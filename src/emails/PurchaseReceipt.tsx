import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface PurchaseReceiptProps {
  webinarTitle: string;
  accessExpiresAt: string;
  siteUrl: string;
}

export function PurchaseReceipt({
  webinarTitle,
  accessExpiresAt,
  siteUrl,
}: PurchaseReceiptProps) {
  const expiryDate = new Date(accessExpiresAt).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Html lang="fr">
      <Head />
      <Preview>Confirmation d&apos;achat — {webinarTitle}</Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Heading style={headingStyle}>Merci pour votre achat !</Heading>

          <Text style={textStyle}>
            Vous avez acheté le replay :{" "}
            <strong>{webinarTitle}</strong>
          </Text>

          <Section style={infoBoxStyle}>
            <Text style={{ ...textStyle, margin: 0 }}>
              Accès valide jusqu&apos;au <strong>{expiryDate}</strong>
            </Text>
          </Section>

          <Text style={textStyle}>
            Connectez-vous à votre compte pour accéder au replay :
          </Text>

          <Section style={{ textAlign: "center" as const, marginTop: "24px" }}>
            <Link href={`${siteUrl}/connexion`} style={buttonStyle}>
              Accéder à mon compte
            </Link>
          </Section>

          <Hr style={hrStyle} />

          <Text style={footerStyle}>
            Si vous n&apos;avez pas effectué cet achat, contactez-nous
            immédiatement.
          </Text>

          <Text style={footerStyle}>
            Psychopaws — Webinaires en psychologie animale
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const bodyStyle = {
  backgroundColor: "#FAF8F5",
  fontFamily: "'DM Sans', Arial, sans-serif",
};

const containerStyle = {
  backgroundColor: "#ffffff",
  borderRadius: "12px",
  border: "1px solid #D9D0C7",
  margin: "40px auto",
  padding: "40px",
  maxWidth: "560px",
};

const headingStyle = {
  color: "#3D7C47",
  fontSize: "24px",
  fontWeight: "700" as const,
  margin: "0 0 24px",
};

const textStyle = {
  color: "#2C2520",
  fontSize: "15px",
  lineHeight: "24px",
  margin: "16px 0",
};

const infoBoxStyle = {
  backgroundColor: "#F2EDE8",
  borderRadius: "8px",
  padding: "16px",
  margin: "16px 0",
};

const buttonStyle = {
  backgroundColor: "#3D7C47",
  borderRadius: "8px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "15px",
  fontWeight: "600" as const,
  padding: "12px 24px",
  textDecoration: "none",
};

const hrStyle = {
  borderColor: "#D9D0C7",
  margin: "32px 0 16px",
};

const footerStyle = {
  color: "#8A7F76",
  fontSize: "13px",
  lineHeight: "20px",
  margin: "8px 0",
};
