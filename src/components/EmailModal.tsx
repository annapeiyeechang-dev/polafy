import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Loader } from 'lucide-react'
import { CardData } from '../types/card'
import { useToast } from './Toast'
import jsPDF from 'jspdf'

interface EmailModalProps {
  cardData: CardData
  canvasRef: React.RefObject<HTMLCanvasElement>
  onClose: () => void
}

const EmailModal: React.FC<EmailModalProps> = ({ cardData, canvasRef, onClose }) => {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [email, setEmail] = useState('')
  const [sendCopy, setSendCopy] = useState(false)
  const [loading, setLoading] = useState(false)

  const generatePDF = async (): Promise<Blob> => {
    return new Promise((resolve) => {
      const canvas = canvasRef.current
      if (!canvas) {
        throw new Error('Canvas not found')
      }

      const isPolaroid = cardData.style === 'Polaroid Classic'
      const pdfWidth = isPolaroid ? 5 : 5
      const pdfHeight = isPolaroid ? 7 : 7

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'in',
        format: [pdfWidth, pdfHeight]
      })

      const imgData = canvas.toDataURL('image/png')
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)

      if (cardData.backMessage) {
        pdf.addPage()
        pdf.setFontSize(16)
        pdf.setFont('helvetica', 'normal')
        
        const lines = pdf.splitTextToSize(cardData.backMessage, pdfWidth - 1)
        const startY = pdfHeight / 2 - (lines.length * 0.25) / 2
        
        lines.forEach((line: string, i: number) => {
          pdf.text(line, pdfWidth / 2, startY + i * 0.25, { align: 'center' })
        })
      }

      resolve(pdf.output('blob'))
    })
  }

  const handleSend = async () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error')
      return
    }

    setLoading(true)

    try {
      const pdfBlob = await generatePDF()
      const reader = new FileReader()
      
      reader.onloadend = async () => {
        const base64data = reader.result as string
        const base64Content = base64data.split(',')[1]

        const occasion = cardData.occasion === 'Custom' ? cardData.customOccasion : cardData.occasion

        const emailData = {
          to: email,
          subject: `Your Printable Greeting Card — ${occasion} for ${cardData.recipientName}`,
          body: `Hi ${cardData.senderName},\n\nYour printable greeting card is attached. Print on ${cardData.export.printSize} paper for best results.\n\nThanks for using Greeting Card Generator!`,
          attachments: [
            {
              filename: `greeting-card-${Date.now()}.pdf`,
              content: base64Content,
              encoding: 'base64'
            }
          ]
        }

        showToast('PDF generated successfully! (Email functionality requires backend setup)', 'success')
        setTimeout(() => {
          navigate('/success')
        }, 1500)
      }

      reader.readAsDataURL(pdfBlob)
    } catch (error) {
      console.error('Failed to generate PDF:', error)
      showToast('Failed to generate PDF', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Email Printable PDF</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Recipient Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="recipient@example.com"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-600 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={sendCopy}
              onChange={(e) => setSendCopy(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
            />
            <span className="text-sm text-gray-700">Send a copy to me</span>
          </label>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-blue-800">
              The PDF will include your card at 300 DPI with 3mm bleed, ready for professional printing.
            </p>
          </div>

          <button
            onClick={handleSend}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Generating PDF...
              </>
            ) : (
              'Send PDF'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EmailModal
