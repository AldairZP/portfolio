import { useCallback, useState } from "react";
import { SweepButton } from "../SweepButton/SweepButton";
import { SocialIcon } from "../SocialIcon/SocialIcon";
import cvPdf from "../../../../assets/portfolio-home/Jonathan_Aldair_Zapata_Ponciano_CV_Web.pdf";
import "./MonolithMobileSocial.css";

const EMAIL_ADDRESS = "Jonathan.Aldair.Work@gmail.com";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/jonathan-zapata-ponciano-676a511a7/";
const GITHUB_URL = "https://github.com/AldairZP";

export function MonolithMobileSocial() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    setCopied(true);
    navigator.clipboard.writeText(EMAIL_ADDRESS).catch(() => {});
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <div className="monolith-mobile-social">
      <SweepButton
        rounded
        direction="bottom"
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        ariaLabel="LinkedIn"
      >
        <SocialIcon name="LinkedIn" />
      </SweepButton>

      <SweepButton
        rounded
        direction="bottom"
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        ariaLabel="GitHub"
      >
        <SocialIcon name="GitHub" />
      </SweepButton>

      <div className="monolith-mobile-social__email">
        <SweepButton
          rounded
          direction="bottom"
          onClick={handleCopyEmail}
          ariaLabel="Copy email to clipboard"
        >
          <SocialIcon name="Email" />
        </SweepButton>

        {copied && (
          <span className="monolith-mobile-social__toast" role="status">
            Copied! {EMAIL_ADDRESS}
          </span>
        )}
      </div>

      <SweepButton
        rounded
        direction="bottom"
        href={cvPdf}
        download="Jonathan_Aldair_Zapata_Ponciano_CV_Web.pdf"
        ariaLabel="Download CV"
      >
        <SocialIcon name="File" />
      </SweepButton>
    </div>
  );
}
