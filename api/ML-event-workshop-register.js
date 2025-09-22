const { createClient } = require("@supabase/supabase-js");
const { formidable } = require("formidable");
const fs = require("fs");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const contentType = req.headers["content-type"] || "";

  // Handle multipart form-data (file upload) directly
  if (contentType.includes("multipart/form-data")) {
    const form = formidable({ multiples: false });

    form.parse(req, async (err, fields, files) => {
      if (err) {
        console.error("Form parse error:", err);
        return res.status(400).json({ error: "Invalid form data" });
      }

      try {
        const name = fields.name;
        const registration_number = fields.registration_number;
        const email = fields.email;
        const year_of_study = fields.year_of_study;
        const department = fields.department;
        const classSlot = fields.class;
        const mobile_number = fields.mobile_number;
        const gender = fields.gender;
        const upi_id = fields.upi_id;
        const transaction_id = fields.transaction_id;

        if (
          !name ||
          !registration_number ||
          !email ||
          !year_of_study ||
          !department ||
          !classSlot ||
          !mobile_number ||
          !gender
        ) {
          return res.status(400).json({ error: "Missing required fields" });
        }

        if (transaction_id && !/^\d{12}$/.test(transaction_id)) {
          return res
            .status(400)
            .json({ error: "Transaction ID must be exactly 12 digits" });
        }
        if (upi_id && !/^[-.\w@]+$/.test(upi_id)) {
          return res.status(400).json({ error: "Invalid UPI ID format" });
        }

        // Upload file to Supabase Storage if provided
        let finalPaymentProofUrl = null;
        let fileField = files.payment_proof || files.paymentProof || files.paymentProofReg || files.file;
        if (Array.isArray(fileField)) fileField = fileField[0];
        if (fileField && fileField.filepath) {
          const buffer = fs.readFileSync(fileField.filepath);
          if (buffer.length > 5 * 1024 * 1024) {
            return res.status(400).json({ error: "File size must be less than 5MB" });
          }
          const originalName = fileField.originalFilename || "proof.jpg";
          const lower = originalName.toLowerCase();
          const ext = lower.endsWith(".png")
            ? "png"
            : lower.endsWith(".webp")
            ? "webp"
            : lower.endsWith(".jpg") || lower.endsWith(".jpeg")
            ? "jpg"
            : "jpg";
          const contentTypeUpload = fileField.mimetype || (ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg");

          const savePath = `ml/${registration_number}_${Date.now()}.${ext}`;
          const { error: uploadError } = await supabase.storage
            .from("ML-payments")
            .upload(savePath, buffer, { contentType: contentTypeUpload, upsert: false });

          if (uploadError) {
            console.error("Upload error:", uploadError);
            return res.status(500).json({ error: "Failed to upload payment proof" });
          }

          const { data: publicUrlData } = supabase.storage
            .from("ML-payments")
            .getPublicUrl(savePath);
          finalPaymentProofUrl = publicUrlData?.publicUrl || null;
        }

        try {
          const { data, error } = await supabase
            .from("ml_competition_registrations")
            .insert([
              {
                name,
                registration_number,
                email,
                year_of_study,
                department,
                class: classSlot,
                mobile_number,
                gender,
                upi_id: upi_id || null,
                transaction_id: transaction_id || null,
                payment_proof_url: finalPaymentProofUrl,
                payment_status: transaction_id ? "Paid" : null,
              },
            ])
            .select();

          if (error) throw error;
          return res.json({ success: true, data });
        } catch (dbErr) {
          if (dbErr?.code === "23505") {
            return res.status(400).json({ error: "Registration number already taken" });
          }
          console.error("DB error:", dbErr);
          return res.status(500).json({ error: "Failed to submit registration" });
        }
      } catch (e) {
        console.error("Handler error:", e);
        return res.status(500).json({ error: "Internal Server Error" });
      }
    });
    return;
  }

  // Only multipart is supported to include file upload
  res.status(415).json({ error: "Unsupported Media Type. Use multipart/form-data with payment_proof file." });
};
