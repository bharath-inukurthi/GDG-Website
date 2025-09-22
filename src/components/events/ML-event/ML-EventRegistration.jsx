import { motion } from "framer-motion";
import styled from "@emotion/styled";
import { DotPattern } from "../../DotPattern";
import { useEffect, useState } from "react";
import { RainbowButton } from "../../RainbowButton";
import { GlowButton } from "../../GradientGlow";
import { useNavigate } from "react-router-dom";
import NLPPayQRImage from "@/assets/events/nlp-workshop/NLPPayQR.jpeg";

const RegistrationSection = styled.section`
  padding: 4rem 2rem;
  background: var(--bg-primary);
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  body.dark & {
    background: var(--bg-primary-dark);
  }
`;

const ContentContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rem;

  @media (max-width: 768px) {
    max-width: 95%;
    gap: 3rem;
  }

  body.dark & {
    color: var(--text-primary-dark);
  }
`;

const Title = styled(motion.h1)`
  text-align: center;
  font-size: 3.5rem;
  font-weight: bold;
  background: linear-gradient(135deg, var(--blue), var(--medium-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  text-align: center;
  font-size: 1.2rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto 2rem;
  line-height: 1.6;

  body.dark & {
    color: var(--text-secondary-dark);
  }
`;

const Form = styled.form`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 2.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  width: 100%;
  body.dark & {
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
  font-weight: 500;

  body.dark & {
    color: var(--text-primary-dark);
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--medium-blue);
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.1);
  }

  body.dark & {
    background: rgba(0, 0, 0, 0.2);
    border-color: rgba(255, 255, 255, 0.1);
    color: var(--text-primary-dark);

    &:focus {
      border-color: var(--medium-blue);
    }
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
  transition: all 0.3s ease;
  cursor: pointer;

  option {
    background: white;
    color: #333;
    padding: 0.5rem;
  }

  &:focus {
    outline: none;
    border-color: var(--medium-blue);
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.1);
  }

  body.dark & {
    background: rgba(0, 0, 0, 0.2);
    border-color: rgba(255, 255, 255, 0.1);
    color: var(--text-primary-dark);

    option {
      background: #2a2a2a;
      color: #e0e0e0;
    }

    &:focus {
      border-color: var(--medium-blue);
    }
  }
`;

const QRSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 2rem 0;
  padding: 1.5rem;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.05),
    rgba(255, 255, 255, 0.02)
  );
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);

  body.dark & {
    background: linear-gradient(
      135deg,
      rgba(0, 0, 0, 0.1),
      rgba(0, 0, 0, 0.05)
    );
    border-color: rgba(255, 255, 255, 0.05);
  }
`;

const QRImage = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 8px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 1rem;
  background: white;
  padding: 0.5rem;

  body.dark & {
    border-color: rgba(255, 255, 255, 0.1);
  }

  @media (max-width: 768px) {
    width: 150px;
    height: 150px;
  }
`;

const QRCaption = styled.p`
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
  text-align: center;

  body.dark & {
    color: var(--text-primary-dark);
  }
`;

const SuccessMessage = styled(motion.div)`
  text-align: center;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  margin-top: 2rem;

  h3 {
    font-size: 1.5rem;
    color: var(--medium-blue);
    margin-bottom: 1rem;
  }

  p {
    color: var(--text-secondary);
    padding-bottom: 1rem;
  }

  body.dark & {
    background: rgba(0, 0, 0, 0.2);
    border-color: rgba(255, 255, 255, 0.1);
  }
`;

const ErrorMessage = styled.div`
  color: var(--medium-red);
  font-size: 0.875rem;
  margin-top: 0.25rem;
`;

const FileUploadArea = styled.div`
  border: 2px dashed rgba(255, 255, 255, 0.3);
  border-radius: 0.5rem;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.02);

  &:hover {
    border-color: var(--medium-blue);
    background: rgba(66, 133, 244, 0.05);
  }

  &.dragover {
    border-color: var(--medium-blue);
    background: rgba(66, 133, 244, 0.1);
  }

  body.dark & {
    border-color: rgba(255, 255, 255, 0.2);
    background: rgba(0, 0, 0, 0.1);

    &:hover {
      border-color: var(--medium-blue);
      background: rgba(66, 133, 244, 0.05);
    }
  }
`;

const FileUploadText = styled.p`
  color: var(--text-secondary);
  margin: 0.5rem 0;

  body.dark & {
    color: var(--text-secondary-dark);
  }
`;

const PreviewImage = styled.img`
  max-width: 200px;
  max-height: 200px;
  border-radius: 0.5rem;
  margin-top: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.2);

  body.dark & {
    border-color: rgba(255, 255, 255, 0.1);
  }
`;

const MlCompetitionRegistration = () => {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isClosed, setIsClosed] = useState(false);

  const [paymentData, setPaymentData] = useState({
    upiId: "",
    transactionId: "",
    paymentProof: null,
  });
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [otherDepartment, setOtherDepartment] = useState("");

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch("/api/ML-event-registration-count");
        const data = await res.json();
        if (res.ok && typeof data.count === "number") {
          setIsClosed(data.count >= 100);
          console.log(data.count);
        }
      } catch {
        // ignore count errors, keep form open by default
      }
    };
    fetchCount();
  }, []);

  if (isClosed) {
    return (
      <RegistrationSection>
        <DotPattern className="opacity-30 dark:opacity-20" />
        <ContentContainer>
          <div className="flex flex-col items-center justify-center">
            <Title initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              ML Competition Registration
            </Title>
            <Subtitle initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              Registrations Closed
            </Subtitle>
            <RainbowButton onClick={() => navigate("/join")}>Join Us</RainbowButton>
            <GlowButton onClick={() => navigate("/ml-competition")}>
              View Competition Details
            </GlowButton>
          </div>
        </ContentContainer>
      </RegistrationSection>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      if (!paymentData.upiId || !paymentData.paymentProof || paymentData.transactionId.length !== 12) {
        throw new Error("Please fill payment details correctly (12-digit Transaction ID and upload proof)");
      }

      const fd = new FormData();
      fd.append("name", e.target.full_name.value);
      fd.append("registration_number", e.target.register_number.value);
      fd.append("email", e.target.email.value);
      fd.append("year_of_study", e.target.year.value);
      fd.append(
        "department",
        (selectedDepartment || e.target.department.value) === "Other"
          ? otherDepartment.trim()
          : (selectedDepartment || e.target.department.value)
      );
      fd.append("class", e.target.class.value);
      fd.append("mobile_number", e.target.mobile_number.value);
      fd.append("gender", e.target.gender?.value || "");
      fd.append("upi_id", paymentData.upiId);
      fd.append("transaction_id", paymentData.transactionId);
      fd.append("payment_proof", paymentData.paymentProof);

      const response = await fetch("/api/ML-event-workshop-register", {
        method: "POST",
        body: fd,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Unknown error occurred");
      }

      setSubmitSuccess(true);
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      e.target.reset();
      setPaymentData({ upiId: "", transactionId: "", paymentProof: null });
    } catch (err) {
      const msg = err?.message || "";
      if (msg.toLowerCase().includes("already taken")) {
        setError("Registration number already taken. Please check and try again.");
      } else {
        setError("Failed to submit registration. Please try again." + (msg ? `: ${msg}` : ""));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <RegistrationSection>
      <DotPattern className="opacity-30 dark:opacity-20" />

      <ContentContainer>
        <div className="flex flex-col items-center justify-center">
          <Title
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            ML Competition Registration
          </Title>
          <Subtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-800"
          >
            Register for “Think, Train, Transform – From Data to Decisions!”
            ML competition conducted by GDG On-Campus KARE.
          </Subtitle>

          <GlowButton onClick={() => navigate("/ml-competition")}>
            View Competition Details
          </GlowButton>
        </div>

        <Form onSubmit={handleSubmit}>
          <FormGrid>
            <FormGroup>
              <Label>Full Name</Label>
              <Input
                name="full_name"
                type="text"
                required
                placeholder="Enter your full name"
              />
            </FormGroup>

            <FormGroup>
              <Label>Register Number</Label>
              <Input
                name="register_number"
                type="text"
                required
                placeholder="Enter your register number"
              />
            </FormGroup>

            <FormGroup>
              <Label>Mobile Number</Label>
              <Input
                name="mobile_number"
                type="tel"
                required
                placeholder="Enter your mobile number"
                pattern="[0-9]{10}"
              />
            </FormGroup>

            <FormGroup>
              <Label>Email</Label>
              <Input
                name="email"
                type="email"
                required
                placeholder="Enter your email"
              />
            </FormGroup>

            <FormGroup>
              <Label>Gender</Label>
              <Select name="gender" required>
                <option value="">Select your gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Year</Label>
              <Select name="year" required>
                <option value="">Select your year</option>
                
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Department</Label>
              <Select
                name="department"
                required
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                <option value="">Select your department</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="Other">Other</option>
              </Select>
            </FormGroup>

            {selectedDepartment === "Other" && (
              <FormGroup>
                <Label>Specify Department</Label>
                <Input
                  type="text"
                  required
                  placeholder="Enter your department"
                  value={otherDepartment}
                  onChange={(e) => setOtherDepartment(e.target.value)}
                />
              </FormGroup>
            )}

            <FormGroup>
              <Label>Class/Slot</Label>
              <Input
                name="class"
                type="text"
                required
                placeholder="Enter your class/slot"
              />
            </FormGroup>
          </FormGrid>

          <QRSection>
            <QRImage src={NLPPayQRImage} alt="Payment QR Code" />
            <QRCaption>Scan here and pay ₹75/-</QRCaption>
          </QRSection>

          <FormGrid>
            <FormGroup>
              <Label>UPI ID</Label>
              <Input
                name="upi_id"
                type="text"
                required
                placeholder="Enter UPI ID used for payment"
                value={paymentData.upiId}
                onChange={(e) =>
                  setPaymentData((prev) => ({ ...prev, upiId: e.target.value }))
                }
              />
            </FormGroup>

            <FormGroup>
              <Label>Transaction ID</Label>
              <Input
                name="transaction_id"
                type="text"
                required
                placeholder="Enter 12-digit transaction ID"
                value={paymentData.transactionId}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 12) {
                    setPaymentData((prev) => ({ ...prev, transactionId: value }));
                  }
                }}
                maxLength={12}
                pattern="\d{12}"
                style={{
                  borderColor:
                    paymentData.transactionId && paymentData.transactionId.length !== 12
                      ? "var(--medium-red)"
                      : undefined,
                }}
              />
              {paymentData.transactionId && paymentData.transactionId.length !== 12 && (
                <ErrorMessage>
                  Transaction ID must be exactly 12 digits (currently {paymentData.transactionId.length})
                </ErrorMessage>
              )}
            </FormGroup>
          </FormGrid>

          <FormGroup>
            <Label>Payment Proof (Screenshot)</Label>
            <FileUploadArea onClick={() => document.getElementById("paymentProofReg").click()}>
              <FileUploadText>
                {paymentData.paymentProof ? paymentData.paymentProof.name : "Click to upload or drag and drop"}
              </FileUploadText>
              <FileUploadText style={{ fontSize: "0.875rem" }}>PNG, JPG up to 5MB</FileUploadText>
              {paymentData.paymentProof && (
                <PreviewImage
                  src={URL.createObjectURL(paymentData.paymentProof)}
                  alt="Payment proof preview"
                />
              )}
            </FileUploadArea>
            <input
              id="paymentProofReg"
              type="file"
              accept="image/*"
              required
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  if (file.size > 5 * 1024 * 1024) {
                    setError("File size must be less than 5MB");
                    return;
                  }
                  if (!file.type.startsWith("image/")) {
                    setError("Please upload an image file");
                    return;
                  }
                  setPaymentData((prev) => ({ ...prev, paymentProof: file }));
                  setError("");
                }
              }}
              style={{ display: "none" }}
            />
          </FormGroup>

          <RainbowButton
            type="submit"
            disabled={isSubmitting}
            style={{ width: "100%", marginTop: "1rem" }}
          >
            {isSubmitting ? "Registering..." : "Register Now"}
          </RainbowButton>

          {error && <ErrorMessage>{error}</ErrorMessage>}
        </Form>

        {submitSuccess && (
          <SuccessMessage
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3>🎉 Registration & Payment Submitted!</h3>
            <p>
              Thank you for registering for the ML Competition. Your payment has been submitted for verification. You&apos;ll receive a confirmation email once verified.
            </p>
            <p>Make sure to also RSVP here</p>
            <RainbowButton
              onClick={() => {
                window.open("https://gdg.community.dev/e/mnr9x5/", "_blank");
              }}
            >
              RSVP
            </RainbowButton>
          </SuccessMessage>
        )}
      </ContentContainer>
    </RegistrationSection>
  );
};

export default MlCompetitionRegistration;
