export const tamplate = (otp: string) => {
    return `
  <div style="margin:0; padding:0; background-color:#0f0f0f; font-family:Arial, sans-serif;">
    <div style="max-width:600px; margin:40px auto; background:#1a1a1a; border-radius:12px; padding:30px; text-align:center; border:1px solid rgba(255,255,255,0.1);">
      
      <h2 style="color:#ffffff; margin-bottom:10px;">OTP Verification</h2>
      
      <p style="color:#a1a1aa; font-size:14px;">
        Use the OTP below to complete your verification. This code is valid for 10 minutes. don't share this code with anyone.
      </p>

      <div style="margin:30px 0;">
        <span style="
          display:inline-block;
          background:#22c55e;
          color:#ffffff;
          font-size:28px;
          letter-spacing:6px;
          padding:12px 24px;
          border-radius:8px;
          font-weight:bold;
        ">
          ${otp}
        </span>
      </div>

      <p style="color:#a1a1aa; font-size:12px;">
        If you didn’t request this, you can safely ignore this email.
      </p>

      <hr style="border:none; border-top:1px solid rgba(255,255,255,0.1); margin:20px 0;" />

      <p style="color:#6b7280; font-size:12px;">
        © ${new Date().getFullYear()} Task Manager. All rights reserved.
      </p>

    </div>
  </div>
  `
}