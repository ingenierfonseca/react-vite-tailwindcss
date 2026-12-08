import type { ContractData } from "./contract.data";

export interface ContractClause {
  title: string;
  paragraphs: string[];
}

/**
 * Borrador de cláusulas. Debe ser revisado por un abogado antes de usarse con pacientes.
 */
export function buildContractClauses(data: ContractData): ContractClause[] {
  const { company, patient, plan } = data;
  const treatments = plan.treatments.length
    ? plan.treatments.map((treatment) => `• ${treatment}`).join("\n")
    : "Según el plan de tratamiento aprobado por el profesional tratante.";

  const payment = plan.isFinanced
    ? `El paciente pagará un monto inicial de ${plan.downPayment} y el saldo de ${plan.balance}, conforme al término de pago "${plan.paymentTermName}" y al cronograma acordado.`
    : `El paciente pagará el monto total de ${plan.total} conforme al término de pago "${plan.paymentTermName}" y al cronograma acordado.`;

  return [
    {
      title: "PRIMERA. OBJETO",
      paragraphs: [
        `${company.name} se obliga a prestar a ${patient.fullName} los servicios odontológicos incluidos en el plan de tratamiento "${plan.name}", consistentes en:`,
        treatments,
      ],
    },
    {
      title: "SEGUNDA. DURACIÓN Y CRONOGRAMA",
      paragraphs: [
        `El plan tendrá una vigencia desde el ${plan.startDate} hasta el ${plan.endDate}, con una duración estimada de ${plan.durationText}. Las citas se agendarán de común acuerdo y podrán ajustarse según la evolución del tratamiento.`,
      ],
    },
    {
      title: "TERCERA. HONORARIOS Y FORMA DE PAGO",
      paragraphs: [
        `El costo total estimado del plan es de ${plan.total}.`,
        payment,
        "Los honorarios no incluyen medicamentos, materiales o estudios complementarios que no estén expresamente señalados, salvo acuerdo escrito.",
      ],
    },
    {
      title: "CUARTA. OBLIGACIONES DEL PACIENTE",
      paragraphs: [
        "El paciente se compromete a: (a) asistir puntualmente a las citas; (b) informar de forma veraz su estado de salud, antecedentes, alergias y medicamentos; (c) cumplir las indicaciones del profesional tratante; y (d) cumplir con los pagos pactados.",
      ],
    },
    {
      title: "QUINTA. OBLIGACIONES DE LA CLÍNICA",
      paragraphs: [
        `${company.name} se compromete a prestar los servicios con profesionales debidamente calificados, observando la normativa sanitaria vigente, a mantener informado al paciente sobre la evolución del tratamiento y a notificarle cualquier cambio en el plan.`,
      ],
    },
    {
      title: "SEXTA. CANCELACIONES E INCUMPLIMIENTO",
      paragraphs: [
        "Las citas que se cancelen deberán comunicarse con la anticipación que la clínica haya establecido. La inasistencia reiterada o el incumplimiento de los pagos pactados podrá dar lugar a la suspensión del plan, previa notificación escrita al paciente.",
      ],
    },
    {
      title: "SÉPTIMA. CONSENTIMIENTO INFORMADO",
      paragraphs: [
        "El paciente declara que el profesional tratante le explicó, en lenguaje comprensible, el diagnóstico, las opciones de tratamiento, los beneficios, los riesgos y las posibles alternativas, y que pudo formular todas las preguntas que consideró necesarias.",
        "Con su firma, el paciente otorga su consentimiento libre e informado para la realización de los procedimientos descritos en este contrato. Reconoce que los resultados pueden variar según su condición biológica y su colaboración con las indicaciones recibidas.",
        "El paciente podrá revocar su consentimiento antes de la realización de cada procedimiento, comunicándolo por escrito a la clínica; la revocación no dará derecho a devolución de los servicios ya prestados.",
      ],
    },
    {
      title: "OCTAVA. PROTECCIÓN DE DATOS PERSONALES Y CLÍNICOS",
      paragraphs: [
        "El paciente autoriza a la clínica a recolectar y tratar sus datos personales y su información clínica, exclusivamente para la prestación de los servicios, la integración de su expediente clínico, la facturación y las comunicaciones relacionadas con el tratamiento.",
        "La clínica mantendrá la confidencialidad de la información conforme al secreto profesional y a la normativa aplicable, y no la compartirá con terceros sin autorización del paciente, salvo cuando exista una obligación legal o una orden de autoridad competente.",
        "El paciente podrá ejercer sus derechos de acceso, rectificación y cancelación de sus datos mediante solicitud escrita dirigida a la clínica.",
      ],
    },
    {
      title: "NOVENA. MODIFICACIONES",
      paragraphs: [
        "Cualquier modificación al plan de tratamiento, a los honorarios o al cronograma de pagos deberá constar por escrito y ser aceptada por ambas partes.",
      ],
    },
    {
      title: "DÉCIMA. LEY APLICABLE Y SOLUCIÓN DE CONTROVERSIAS",
      paragraphs: [
        "Este contrato se rige por las leyes de la República de Nicaragua. Cualquier controversia será resuelta de manera amistosa entre las partes y, de no lograrse, ante la autoridad competente.",
      ],
    },
    {
      title: "DÉCIMA PRIMERA. ACEPTACIÓN",
      paragraphs: [
        "Las partes declaran haber leído íntegramente este contrato, comprender su contenido y aceptarlo en todos sus términos, firmándolo en señal de conformidad.",
      ],
    },
  ];
}
