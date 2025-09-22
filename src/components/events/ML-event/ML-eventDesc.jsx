import { motion } from "framer-motion";
import styled from "@emotion/styled";
import { DotPattern } from "../../DotPattern";

import { Calendar, Clock, MapPin, BookOpen, List } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
// import { FaWhatsapp } from "react-icons/fa";

const EventSection = styled.section`
  min-height: 100vh;
  background: linear-gradient(
    135deg,
    var(--bg-primary) 0%,
    var(--bg-secondary) 100%
  );
  position: relative;
  overflow: hidden;

  body.dark & {
    background: linear-gradient(
      135deg,
      var(--bg-primary-dark) 0%,
      var(--bg-secondary-dark) 100%
    );
  }
`;

const ContentContainer = styled(motion.div)`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const EventTitle = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, var(--medium-blue), var(--light-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }

  body.dark & {
    background: linear-gradient(135deg, var(--light-blue), var(--medium-blue));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const EventCaption = styled(motion.p)`
  font-size: 1.25rem;
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  body.dark & {
    color: var(--text-secondary-dark);
  }
`;

const EventDetails = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const DetailCard = styled(motion.div)`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);

  h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--text-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  p {
    color: var(--text-secondary);
    font-size: 1rem;
  }

  body.dark & {
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1));
    border-color: rgba(255, 255, 255, 0.1);

    h3 {
      color: var(--text-primary-dark);
    }

    p {
      color: var(--text-secondary-dark);
    }
  }
`;

const EventDescription = styled(motion.div)`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);

  h2 {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: var(--text-primary);
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  p {
    font-size: 1.1rem;
    line-height: 1.7;
    color: var(--text-secondary);
    margin-bottom: 1rem;
  }

  body.dark & {
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1));
    border-color: rgba(255, 255, 255, 0.1);

    h2 {
      color: var(--text-primary-dark);
    }

    p {
      color: var(--text-secondary-dark);
    }
  }
`;


const RSVPWidget = styled(motion.div)`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);

  p {
    font-size: 1.1rem;
    margin-bottom: 1rem;
    color: var(--text-primary);
  }

  body.dark & {
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1));
    border-color: rgba(255, 255, 255, 0.1);

    p {
      color: var(--text-primary-dark);
    }
  }
`;

// const WhatsAppWidget = styled(motion.div)`
//   background: linear-gradient(
//     135deg,
//     rgba(255, 255, 255, 0.1),
//     rgba(255, 255, 255, 0.05)
//   );
//   backdrop-filter: blur(10px);
//   border-radius: 12px;
//   padding: 1.5rem;
//   text-align: center;
//   border: 1px solid rgba(255, 255, 255, 0.2);
//   box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: space-between;

//   p {
//     font-size: 1.1rem;
//     margin-bottom: 1rem;
//     color: var(--text-primary);
//   }

//   body.dark & {
//     background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1));
//     border-color: rgba(255, 255, 255, 0.1);

//     p {
//       color: var(--text-primary-dark);
//     }
//   }
// `;

const PulseButton = styled(motion.button)`
  background-color: #1a73e8; /* Google's primary blue */
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);

  &:hover {
    background-color: #174ea6; /* Slightly darker blue */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    transform: translateY(-1px);
  }

  &:active {
    background-color: #0c47a1;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    transform: translateY(0);
  }

  /* Dark mode styles */
  body.dark & {
    background-color: #8ab4f8; /* Lighter blue for dark mode */
    color: #202124;

    &:hover {
      background-color: #669df6;
      box-shadow: 0 4px 8px rgba(255, 255, 255, 0.2);
    }

    &:active {
      background-color: #4285f4;
    }
  }
`;

// const WhatsAppButton = styled(motion.button)`
//   background-color: #25d366; /* WhatsApp green */
//   color: white;
//   border: none;
//   padding: 0.75rem 2rem;
//   border-radius: 8px;
//   font-weight: 600;
//   font-size: 1.1rem;
//   cursor: pointer;
//   transition: all 0.2s ease-in-out;
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 0.5rem;

//   &:hover {
//     background-color: #128c7e; /* Darker WhatsApp green */
//     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
//     transform: translateY(-1px);
//   }

//   &:active {
//     background-color: #075e54; /* Even darker green */
//     box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
//     transform: translateY(0);
//   }

//   /* Dark mode styles */
//   body.dark & {
//     background-color: #25d366;
//     color: white;

//     &:hover {
//       background-color: #128c7e;
//       box-shadow: 0 4px 8px rgba(37, 211, 102, 0.3);
//     }

//     &:active {
//       background-color: #075e54;
//     }
//   }
// `;

const PrerequisitesList = styled(motion.div)`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);

  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: var(--text-primary);
  }

  li {
    font-size: 1.1rem;
    color: var(--text-secondary);
    margin-bottom: 0.75rem;
    padding-left: 1rem;
    position: relative;
    list-style: none;

    &:before {
      content: "•";
      color: var(--medium-blue);
      font-weight: bold;
      position: absolute;
      left: 0;
    }
  }

  body.dark & {
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1));
    border-color: rgba(255, 255, 255, 0.1);

    h3 {
      color: var(--text-primary-dark);
    }

    li {
      color: var(--text-secondary-dark);
    }
  }
`;

const AgendaList = styled(motion.div)`
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);

  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 2rem;
    color: var(--text-primary);
  }

  div {
    margin-bottom: 2rem;

    &:last-child {
      margin-bottom: 0;
    }

    h4 {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--medium-blue);
      margin-bottom: 1rem;
    }

    li {
      font-size: 1rem;
      color: var(--text-secondary);
      margin-bottom: 0.5rem;
      padding-left: 1rem;
      position: relative;
      list-style: none;

      &:before {
        content: "•";
        color: var(--medium-blue);
        font-weight: bold;
        position: absolute;
        left: 0;
      }
    }
  }

  body.dark & {
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1));
    border-color: rgba(255, 255, 255, 0.1);

    h3 {
      color: var(--text-primary-dark);
    }

    div {
      h4 {
        color: var(--light-blue);
      }

      li {
        color: var(--text-secondary-dark);
      }
    }
  }
`;

const MlCompetitionDesc = () => {
  const navigate = useNavigate();
  return (
    <EventSection>
      <DotPattern className="opacity-30 dark:opacity-20" />
      <ContentContainer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <EventTitle
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Think, Train, Transform – From Data to Decisions!
        </EventTitle>

        <EventCaption
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A hands-on Machine Learning competition by GDG On-Campus KARE
        </EventCaption>

        <RSVPWidget
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3>Registrations open!</h3>
          <p>
            Join the ML challenge to analyze, model, and present end-to-end
            solutions.
          </p>
          <Link
            to="/ml-competition/register"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ display: "inline-block" }}
          >
            <PulseButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Register
            </PulseButton>
          </Link>

          {/**
           * Previous button (Join us) retained for reference:
           * <PulseButton
           *   whileHover={{ scale: 1.05 }}
           *   whileTap={{ scale: 0.95 }}
           *   onClick={() =>
           *     window.open("https://linktr.ee/GDG_on_Campus_Kare", "_blank")
           *   }
           * >
           *   Join us
           * </PulseButton>
           */}
        </RSVPWidget>

        <EventDetails
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <DetailCard>
            <h3>
              <Calendar className="w-6 h-6 text-blue-500" />
              Date
            </h3>
            <p>12-10-2025</p>
          </DetailCard>
          <DetailCard>
            <h3>
              <Clock className="w-6 h-6 text-green-500" />
              Time
            </h3>
            <p>9:00 AM - 5:00 PM</p>
          </DetailCard>
          <DetailCard>
            <h3>
              <MapPin className="w-6 h-6 text-red-500" />
              Venue
            </h3>
            <p>8301A Lab</p>
          </DetailCard>
          <DetailCard>
            <h3>
              <List className="w-6 h-6 text-blue-500" />
              Registration Fee
            </h3>
            <p>₹75 per student</p>
          </DetailCard>
        </EventDetails>

        <EventDescription
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2>
            <BookOpen className="w-8 h-8 text-blue-500" />
            About the Competition
          </h2>
          <p>
            A practical ML competition focused on end-to-end problem solving:
            understand scenarios, choose the right approach, build and evaluate
            models, and present deployable solutions. Designed to test real
            ML engineering skills in both reasoning and hands-on execution.
          </p>
        </EventDescription>

        {/* Speaker section removed as per request */}

        <PrerequisitesList
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <List className="w-6 h-6 text-blue-500" />
            Participation Details
          </h3>
          <li>Participants limit: 100 (50 teams, max 2 students per team)</li>
          <li>Eligibility: Open to all 2nd, 3rd and 4th year students</li>
          <li>Bring your own laptop for Round 2</li>
        </PrerequisitesList>

        <AgendaList
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <List className="w-6 h-6 text-blue-500" />
            Rounds
          </h3>

          <div>
            <h4 className="text-lg font-semibold pb-2">Round 1: Paper & Pen</h4>
            <li>Scenario understanding and problem framing</li>
            <li>Choose ML approach: classification, regression, clustering, etc.</li>
            <li>Justify model choice without using AI tools</li>
          </div>

          <div>
            <h4 className="text-lg font-semibold pb-2">Round 2: Hands-on</h4>
            <li>Develop, train, and evaluate models on real datasets</li>
            <li>Evaluation on accuracy and relevant metrics</li>
            <li>Readiness for deployment counts</li>
          </div>
        </AgendaList>

        <PrerequisitesList
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-500" />
            What You{"'"}ll Get
          </h3>
          <li>Opportunity to practice end-to-end ML workflow</li>
          <li>Certificates of participation</li>
          <li>Networking with GDG community and peers</li>
          <li>Eligible for 1 Experiential Elective (as per institute policy)</li>
        </PrerequisitesList>
      </ContentContainer>
    </EventSection>
  );
};

export default MlCompetitionDesc;
