import express from 'express'

import { callLLM } from '../services/llmService.js'

import {
  resizeArtboard,
  moveNode,
  resizeNode
} from '../services/layoutTransforms.js'

import { validateLayout }
from '../utils/jsonValidator.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const {
      message,
      layout,
      history
    } = req.body

    let updatedLayout =
      structuredClone(layout)

    const lower =
      message.toLowerCase()

    // 9:16 conversion
    if (
      lower.includes('9:16')
    ) {
      updatedLayout =
        resizeArtboard(
          updatedLayout,
          1080,
          1920
        )
    }

    // headline move
    if (
      lower.includes('headline') &&
      lower.includes('top')
    ) {
      const headlineId =
        Object.values(updatedLayout.nodes)
          .find(
            node =>
              node.type === 'text' &&
              node.style?.visual?.fontSize >= 70
          )?.id

      if (headlineId) {
        updatedLayout =
          moveNode(
            updatedLayout,
            headlineId,
            'top'
          )
      }
    }

    // smaller
    if (
      lower.includes('headline') &&
      lower.includes('smaller')
    ) {
      const headlineId =
        Object.values(updatedLayout.nodes)
          .find(
            node =>
              node.type === 'text' &&
              node.style?.visual?.fontSize >= 70
          )?.id

      if (headlineId) {
        updatedLayout =
          resizeNode(
            updatedLayout,
            headlineId,
            0.8
          )
      }
    }

    validateLayout(updatedLayout)

    const explanation =
      await callLLM(
        message,
        history
      )

    return res.json({
      updatedLayout,
      explanation
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      error: 'Server error'
    })
  }
})

export default router