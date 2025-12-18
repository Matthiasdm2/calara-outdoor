import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { name, email, message, product } = req.body || {}
    if (!email || !message) return res.status(400).json({ error: 'Vul minstens je e-mail en bericht in' })

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'Calara Outdoor <noreply@calara-outdoor.nl>',
      to: 'info@calara-outdoor.nl', // Replace with your email
      subject: `Nieuwe offerte aanvraag${product ? ` voor ${product}` : ''}`,
      html: `
        <h2>Nieuwe offerte aanvraag</h2>
        <p><strong>Naam:</strong> ${name || 'Niet opgegeven'}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Product:</strong> ${product || 'Niet opgegeven'}</p>
        <p><strong>Bericht:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return res.status(500).json({ error: 'Fout bij verzenden e-mail' })
    }

    console.log('Email sent:', data)
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return res.status(500).json({ error: 'Interne serverfout' })
  }
}
