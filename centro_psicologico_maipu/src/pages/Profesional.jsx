import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "./Profesional.css";

const profesionales = [
{
    id: "1",
    nombre: "Patricia Santander",
    descripcion: "Psicóloga Clínica – Perito Judicial Forense",
    imagen: "/patricia-santander.jpg",
    precioOnline: "$25.000",
    precioPresencial: "$30.000",
    calendarioUrl:
      "https://calendar.google.com/calendar/embed?src=CORREO_PATY_CALENDARIO&ctz=America/Santiago",
    detalles: (
      <>
        <p>
          Con una sólida trayectoria desde 2016, Patricia Santander se desempeña
          como Directora y Psicóloga Clínica en el Centro Psicológico Centenario
          en Maipú. Lidera y supervisa procesos psicoterapéuticos especializados
          en psicodiagnóstico y psicoterapia individual, trabajando con niños,
          adolescentes, adultos mayores, parejas y familias. Su compromiso
          incluye la atención sensible y especializada a víctimas de abuso
          sexual infantil (ASI), brindando contención y acompañamiento.
        </p>
        <p>
          Paralelamente, Patricia ejerce como Perito Judicial Forense
          independiente, asesorando jurídicamente en casos relacionados con el
          ámbito psicológico. Elabora informes psicosociales para causas penales
          y familiares, evaluaciones de daño psicológico, competencias
          parentales y participa activamente en entrevistas a imputados y sus
          familias, aportando desde su experticia clínica al sistema judicial.
        </p>
        <p>Sus principales áreas de trabajo incluyen:</p>
        <ul>
          <li>
            Psicoterapia clínica para diversos grupos etarios y problemáticas
          </li>
          <li>Evaluaciones psicológicas y peritajes en contexto judicial</li>
          <li>
            Diseño e impartición de talleres de habilidades sociales, autoestima
            y psicoeducación parental
          </li>
          <li>Formación académica y supervisión de nuevos profesionales</li>
          <li>
            Participación en programas sociales de reinserción y prevención del
            maltrato infantil
          </li>
        </ul>
        <p>Formación Académica y Capacitación:</p>
        <ul>
          <li>
            Diplomado en Peritaje Psicológico y Social en Contexto Judicial –
            Universidad Andrés Bello (2023)
          </li>
          <li>
            Diplomado Internacional en Estrategias Clínicas de Terapia Breve –
            ADIPA (2021)
          </li>
          <li>
            Psicóloga titulada con distinción – Universidad de Las Américas
            (2015)
          </li>
          <li>
            Cursos y seminarios en psicopatología forense, violencia de género,
            apego infantil, autocuidado emocional, y grafología.
          </li>
        </ul>
        <p>
          Patricia combina rigurosidad técnica con empatía, impulsando procesos
          terapéuticos integrales que promueven la salud mental, la justicia y
          el bienestar de sus pacientes y comunidades.
        </p>
      </>
    ),
  },
  {
  id: "2",
  nombre: "Yasna Valdés",
  descripcion: "Psicóloga Clínica – Especialista en Evaluación Psicológica y Procesos de Reparación",
  imagen: "/yasna.jpg",
  precioOnline: "$25.000",
  precioPresencial: "$30.000",
  calendarioUrl:
    "https://calendar.google.com/calendar/embed?src=CORREO_YASNA_CALENDARIO&ctz=America/Santiago",
  detalles: (
    <>
      <p>
        Psicóloga clínica egresada con distinción máxima, con más de 10 años de experiencia en el abordaje de procesos de reparación por vulneración de derechos, trastornos del ánimo y de la conducta. Amplia trayectoria en psicodiagnóstico, intervención terapéutica y trabajo en equipos multidisciplinarios.
      </p>
      <p>Formación Clínica:</p>
      <ul>
        <li>Psicóloga clínica</li>
        <li>Diplomada en Salud Mental</li>
        <li>Diplomada en Pruebas Psicológicas y Proyectivas</li>
        <li>Post-título en Infancia, Adolescencia y Familia</li>
        <li>Diplomada en Derechos Humanos</li>
        <li>Diplomada en Drogodependencias y Reducción de Daños</li>
        <li>Diplomada en Peritaje Social y Psicológico</li>
        <li>Diplomada en Herramientas Psicolaborales</li>
        <li>Diplomada en Neurodesarrollo</li>
      </ul>
      <p>Certificaciones y Herramientas Psicométricas:</p>
      <ul>
        <li>Acreditada en Test WISC-V</li>
        <li>Acreditada en Test ADOS-2</li>
        <li>Acreditada en Test ADI-R</li>
        <li>Aplicadora de técnicas proyectivas como Zulliger, PBLL, TRO y CAT-A/H</li>
      </ul>
      <p>
        Yasna destaca por su mirada integral, su compromiso ético y su sensibilidad clínica, entregando un acompañamiento terapéutico respetuoso, profundo y profesional a lo largo de todo el ciclo vital.
      </p>
    </>
  )
},
  {
    id: "3",
    nombre: "Nuevo Profesional",
    descripcion:
      "Psicóloga Clínica cofundadora en Centro de salud Santander&Valdes. Spa Diploma Internacional en Estrategias Clínicas en Psicoterapia Breve. Diploma Perito en ámbito judicial. UNAB",
    imagen: "/profesional3.jpg",
    precioOnline: "$20.000",
    precioPresencial: "$28.000",
    calendarioUrl: "https://calendar.google.com/calendar/embed?src=CORREO_NUEVO_CALENDARIO&ctz=America/Santiago"
  }
];

const Profesional = () => {
  const { id } = useParams();
  const [mostrarCalendario, setMostrarCalendario] = useState(false);

  const profesional = profesionales.find((p) => p.id === id);

  if (!profesional) {
    return (
      <Container style={{ marginTop: "70px" }}>
        <h2>Profesional no encontrado</h2>
      </Container>
    );
  }

  return (
    <Container style={{ marginTop: "70px" }}>
      <Row className="align-items-center">
        {/* Imagen a la izquierda */}
        <Col md={6} className="d-flex justify-content-center">
          <img
            src={profesional.imagen}
            alt={profesional.nombre}
            className="img-fluid rounded shadow"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </Col>

        {/* Info a la derecha */}
        <Col md={6}>
          <Card className="p-4">
            <Card.Title>{profesional.nombre}</Card.Title>
            <Card.Text>{profesional.descripcion}</Card.Text>
            <ul>
              <li><strong>Consulta online:</strong> {profesional.precioOnline}</li>
              <li><strong>Consulta presencial:</strong> {profesional.precioPresencial}</li>
            </ul>
            <Button
              variant="primary"
              onClick={() => setMostrarCalendario(!mostrarCalendario)}
            >
              {mostrarCalendario ? "Ocultar agenda" : "Agendar hora"}
            </Button>
          </Card>
        </Col>
      </Row>

      {mostrarCalendario && (
        <Row className="mt-4">
          <Col>
            <div className="calendar-embed">
              <iframe
                src="https://calendar.google.com/calendar/embed?src=6e697999cb5ce86c937ccdc8f664ad528f0945b307293f1bac22862ecc94cf1e%40group.calendar.google.com&ctz=America%2FSantiago"
                style={{ border: 0 }}
                width="100%"
                height="600"
                frameBorder="0"
                scrolling="no"
                title={`Calendario de ${profesional.nombre}`}
              ></iframe>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Profesional;
