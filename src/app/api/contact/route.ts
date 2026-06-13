import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API)

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const { error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'muzamilriazthaheemmrt@gmail.com',
      subject: `New Contact Form - ${body.name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${body.name}</p>
        <p><strong>Email:</strong> ${body.email}</p>
        <p><strong>Type:</strong> ${body.inquiryType}</p>
        <p><strong>Message:</strong></p>
        <p>${body.message}</p>
      `,
    })

    if (error) {
      return Response.json({ error }, { status: 500 })
    }

    return Response.json({ success: true })
  } catch (err) {
    return Response.json({ error: err }, { status: 500 })
  }
}