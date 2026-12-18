
import { useState } from "react";

import {
  Box,
  Button,
  TextField,
  Typography,
  Tooltip,
  IconButton,
  Alert,
  Snackbar,
} from "@mui/material";

import GitHubIcon from "@mui/icons-material/GitHub";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import emailjs from "@emailjs/browser";
import { skillsSectionStyles } from "../styles/sectionStyles";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);

  const email = "leooenlvj@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("No se pudo copiar el correo:", error);
    }
  };



  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSending(true);

    try {
      const templateParams = {
        ...formData,
        time: new Date().toLocaleString("es-AR"),
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setFeedback({
        open: true,
        severity: "success",
        message: "¡Mensaje enviado correctamente!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      } catch (error) {
        console.error("Error al enviar el correo:", error);

        setFeedback({
          open: true,
          severity: "error",
          message: "No se pudo enviar el mensaje. Intentá nuevamente.",
        });

      } finally {
        setSending(false);
      }
    };
    const fieldStyles = {
    "& .MuiInputLabel-root": {
      color: "#94A3B8",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#38BDF8",
    },
    "& .MuiOutlinedInput-root": {
      color: "#fff",
      borderRadius: 2,
      backgroundColor: "rgba(255,255,255,0.02)",
      "& fieldset": {
        borderColor: "rgba(255,255,255,0.12)",
      },
      "&:hover fieldset": {
        borderColor: "rgba(56,189,248,0.5)",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#38BDF8",
      },
    },
  };

  const [sending, setSending] = useState(false);

  const [feedback, setFeedback] = useState<{
    open: boolean;
    severity: "success" | "error";
    message: string;
  }>({
    open: false,
    severity: "success",
    message: "",
  });

  return (
    <Box
  id="contact"sx={skillsSectionStyles}
>
      {/* Encabezado */}
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography
          sx={{
            color: "#38BDF8",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 3,
            mb: 2,
          }}
        >
          CONTACTO
        </Typography>

        <Typography
          variant="h3"
          sx={{
            color: "#fff",
            fontWeight: 700,
            fontSize: { xs: "2rem", md: "2.8rem" },
            mb: 2,
          }}
        >
          ¿Hablamos de tu próximo proyecto?
        </Typography>

        <Typography
          sx={{
            color: "#94A3B8",
            maxWidth: 600,
            mx: "auto",
            lineHeight: 1.8,
          }}
        >
          Estoy abierto a nuevas oportunidades, colaboraciones
          y proyectos. Contame tu idea y veamos cómo podemos
          llevarla adelante.
        </Typography>
      </Box>

      {/* Contenido */}
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "0.8fr 1.2fr",
          },
          gap: { xs: 5, md: 8 },
          alignItems: "start",
        }}
      >
        {/* Información de contacto */}
        <Box sx={{ pt: { md: 2 } }}>
          <Typography
            variant="h5"
            sx={{
              color: "#fff",
              fontWeight: 700,
              mb: 2,
            }}
          >
            Conectemos
          </Typography>

          <Typography
            sx={{
              color: "#94A3B8",
              lineHeight: 1.8,
              mb: 4,
            }}
          >
            Si tenés una propuesta laboral, un proyecto
            interesante o simplemente querés intercambiar
            ideas sobre desarrollo, no dudes en escribirme.
          </Typography>

          {/* Email */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 3,
            }}
          >
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                backgroundColor: "rgba(56,189,248,0.1)",
                color: "#38BDF8",
                display: "flex",
              }}
            >
              <EmailOutlinedIcon />
            </Box>

            <Box>
              <Typography
                sx={{ color: "#64748B", fontSize: 12 }}
              >
                Correo electrónico
              </Typography>

              
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  color: "#a0a0a0",
                  fontSize: 14,
                }}
              >
                Ver correo electrónico
              </Typography>

              <Tooltip title={copied ? "¡Copiado!" : "Copiar correo"}>
                <IconButton
                  size="small"
                  onClick={handleCopyEmail}
                  sx={{
                    color: copied ? "#22C55E" : "#38BDF8",
                    opacity: { xs: 1, md: 0 },
                    transition: "all 0.3s ease",
                    ".MuiBox-root:hover &": {
                      opacity: 1,
                    },
                    "&:hover": {
                      backgroundColor: "rgba(56,189,248,0.12)",
                    },
                  }}
                >
                  {copied ? (
                    <CheckIcon fontSize="small" />
                  ) : (
                    <ContentCopyIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>
            </Box>

            </Box>
          </Box>

          {/* GitHub */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 4,
            }}
          >
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                backgroundColor: "rgba(56,189,248,0.1)",
                color: "#38BDF8",
                display: "flex",
              }}
            >
              <GitHubIcon />
            </Box>

            <Box>
              <Typography
                sx={{ color: "#fff", fontSize: 12 }}
              >
                GitHub
              </Typography>

              <Typography
                component="a"
                href="https://github.com/LeonelMauro"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: "#a0a0a0",
                  fontSize: 14,
                  textDecoration: "none",
                  "&:hover": { color: "#38BDF8" },
                }}
              >
                github.com/LeonelMauro
              </Typography>
            </Box>
          </Box>

          <Typography
            sx={{
              color: "#38BDF8",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Disponible para nuevos desafíos.
          </Typography>
        </Box>

        {/* Formulario */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            p: { xs: 2.5, md: 4 },
            borderRadius: 3,
            backgroundColor: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#fff",
              fontWeight: 600,
              mb: 1,
            }}
          >
            Enviame un mensaje
          </Typography>

          {/* Nombre y correo */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              gap: 2,
            }}
          >
            <TextField
              label="Nombre"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              fullWidth
              sx={fieldStyles}
            />

            <TextField
              label="Correo electrónico"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              fullWidth
              sx={fieldStyles}
            />
          </Box>

          <TextField
            label="Asunto"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            fullWidth
            sx={fieldStyles}
          />

          <TextField
            label="Mensaje"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            multiline
            rows={5}
            fullWidth
            sx={fieldStyles}
          />

          <Button
            type="submit"
            variant="contained"
            endIcon={<SendRoundedIcon />}
            disabled={sending}
            sx={{
              py: 1.5,
              backgroundColor: "#38BDF8",
              color: "#0F172A",
              fontWeight: 700,
              textTransform: "none",
              fontSize: 15,
              borderRadius: 2,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#0EA5E9",
                boxShadow: "0 5px 20px rgba(56,189,248,0.2)",
              },
              "&.Mui-disabled": {
                backgroundColor: "#64748B",
                color: "#fff",
              },
            }}
          >
            {sending ? "Enviando..." : "Enviar mensaje"}
          </Button>
        </Box>
      </Box>
      <Snackbar
  open={feedback.open}
  autoHideDuration={5000}
  onClose={() =>
    setFeedback({ ...feedback, open: false })
  }
  anchorOrigin={{
    vertical: "bottom",
    horizontal: "center",
  }}
>
  <Alert
    onClose={() =>
      setFeedback({ ...feedback, open: false })
    }
    severity={feedback.severity}
    variant="filled"
    sx={{ width: "100%" }}
  >
    {feedback.message}
  </Alert>
</Snackbar>
    </Box>
  );
}

export default Contact;
