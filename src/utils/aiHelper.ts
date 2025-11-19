interface ImageAnalysis {
  occasion: string
  mood: string
  peopleCount: number
  setting: string
  suggestions: string[]
}

export const analyzePhotoAndGenerateSuggestions = async (
  photoBase64: string,
  generationCount: number = 0
): Promise<string[]> => {
  try {
    const varietyPrompt = generationCount > 0 
      ? `This is generation #${generationCount + 1}. Create COMPLETELY DIFFERENT messages from previous generations. Be creative and explore new angles, emotions, and perspectives.`
      : ''

    const prompt = `Analyze this photo and generate 3 short, heartfelt messages perfect for a Polaroid. 

${varietyPrompt}

Consider:
- What occasion or event might this be? (birthday, wedding, vacation, everyday moment, etc.)
- What emotions are present? (joy, love, nostalgia, celebration, etc.)
- Who might be in the photo? (friends, family, couple, solo, pets, etc.)
- What's the setting? (indoor, outdoor, party, nature, city, etc.)

Based on your analysis, create 3 personalized messages that:
- Are under 50 characters each
- Match the occasion and mood
- Feel authentic and heartfelt
- Could be handwritten on a Polaroid
- Are UNIQUE and different from typical messages

Return ONLY the 3 messages, one per line, without quotes or numbering.`

    const response = await fetch('https://proxy.chatandbuild.com/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_PROXY_SERVER_ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        url: 'https://api.anthropic.com/v1/messages',
        method: 'POST',
        headers: {
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY || '',
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json'
        },
        body: {
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 200,
          temperature: 0.9 + (generationCount * 0.1),
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'image',
                  source: {
                    type: 'base64',
                    media_type: 'image/jpeg',
                    data: photoBase64
                  }
                },
                {
                  type: 'text',
                  text: prompt
                }
              ]
            }
          ]
        }
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error('AI API Error:', errorData)
      throw new Error(`AI request failed: ${response.status}`)
    }

    const data = await response.json()
    const text = data.content[0].text
    const suggestions = text.split('\n')
      .map((line: string) => line.trim())
      .filter((line: string) => line.length > 0 && line.length <= 50)
      .slice(0, 3)

    if (suggestions.length === 0) {
      throw new Error('No valid suggestions generated')
    }

    return suggestions
  } catch (error) {
    console.error('AI generation error:', error)
    const fallbackSets = [
      [
        'Making memories together',
        'This moment right here',
        'Best day ever!'
      ],
      [
        'Forever grateful for this',
        'Pure happiness captured',
        'Living our best life'
      ],
      [
        'Cherishing every second',
        'Love this so much',
        'Perfect moment in time'
      ]
    ]
    return fallbackSets[generationCount % fallbackSets.length]
  }
}

export const generateSubtextSuggestions = async (
  occasion: string,
  recipientType: string,
  recipientName: string,
  senderName: string,
  photoBase64?: string,
  generationCount: number = 0
): Promise<string[]> => {
  if (photoBase64) {
    return analyzePhotoAndGenerateSuggestions(photoBase64, generationCount)
  }

  try {
    const varietyPrompt = generationCount > 0 
      ? `This is generation #${generationCount + 1}. Create COMPLETELY DIFFERENT messages from previous generations. Explore new emotions, tones, and perspectives.`
      : ''

    const prompt = `Generate 3 short, heartfelt messages for a Polaroid card.

${varietyPrompt}

Context:
- Occasion: ${occasion}
- Recipient: ${recipientName} (${recipientType})
- From: ${senderName}

Create 3 messages that:
- Are under 50 characters each
- Match the occasion and relationship
- Feel personal and authentic
- Could be handwritten on a Polaroid
- Are UNIQUE and creative

Return only the 3 messages, one per line.`

    const response = await fetch('https://proxy.chatandbuild.com/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_PROXY_SERVER_ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        url: 'https://api.anthropic.com/v1/messages',
        method: 'POST',
        headers: {
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY || '',
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json'
        },
        body: {
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 150,
          temperature: 0.9 + (generationCount * 0.1),
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        }
      })
    })

    if (!response.ok) {
      throw new Error('AI request failed')
    }

    const data = await response.json()
    const text = data.content[0].text
    const suggestions = text.split('\n')
      .map((line: string) => line.trim())
      .filter((line: string) => line.length > 0)
      .slice(0, 3)
    
    return suggestions
  } catch (error) {
    console.error('AI generation error:', error)
    const fallbackSets = [
      [
        'Wishing you all the best',
        'Hope this makes you smile',
        'Thinking of you today'
      ],
      [
        'You mean the world to me',
        'Grateful for you always',
        'Here\'s to many more moments'
      ],
      [
        'Celebrating you today',
        'So lucky to know you',
        'Making memories with you'
      ]
    ]
    return fallbackSets[generationCount % fallbackSets.length]
  }
}

export const generateMessageSuggestions = async (generationCount: number = 0): Promise<string[]> => {
  try {
    const varietyPrompt = generationCount > 0 
      ? `This is generation #${generationCount + 1}. Create COMPLETELY DIFFERENT messages. Be creative and unique.`
      : ''

    const prompt = `Generate 3 short, heartfelt messages perfect for a Polaroid photo.

${varietyPrompt}

These should be:
- Personal and warm
- Under 50 characters each
- Suitable for capturing a moment or memory
- UNIQUE and creative

Return only the 3 messages, one per line.`

    const response = await fetch('https://proxy.chatandbuild.com/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_PROXY_SERVER_ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        url: 'https://api.anthropic.com/v1/messages',
        method: 'POST',
        headers: {
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY || '',
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json'
        },
        body: {
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 150,
          temperature: 0.9 + (generationCount * 0.1),
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        }
      })
    })

    if (!response.ok) {
      throw new Error('AI request failed')
    }

    const data = await response.json()
    const text = data.content[0].text
    const suggestions = text.split('\n').filter((line: string) => line.trim())
    return suggestions.slice(0, 3)
  } catch (error) {
    console.error('AI generation error:', error)
    return []
  }
}
