import { Document, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ContractData } from "./contract.data";
import { orBlank } from "./contract.data";
import { buildContractClauses } from "./contract-clauses";

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 56,
    paddingHorizontal: 44,
    fontSize: 9.5,
    fontFamily: "Helvetica",
    color: "#1e293b",
    lineHeight: 1.45,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 2,
    borderBottomColor: "#2563eb",
    paddingBottom: 12,
    marginBottom: 14,
  },
  brand: { flexDirection: "row", gap: 10, alignItems: "flex-start", flex: 1 },
  logo: { width: 52, height: 52, objectFit: "contain" },
  companyName: { fontSize: 14, fontWeight: "bold", color: "#1d4ed8" },
  muted: { fontSize: 8, color: "#64748b", marginTop: 1 },
  docBox: { textAlign: "right", width: 170 },
  docTitle: { fontSize: 10, fontWeight: "bold" },
  docMeta: { fontSize: 8, color: "#64748b", marginTop: 2 },
  title: {
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: 9.5,
    fontWeight: "bold",
    backgroundColor: "#f1f5f9",
    paddingVertical: 4,
    paddingHorizontal: 6,
    marginTop: 12,
    marginBottom: 6,
  },
  row: { flexDirection: "row", marginBottom: 3 },
  label: { width: 120, fontWeight: "bold" },
  value: { flex: 1 },
  paragraph: { marginBottom: 5, textAlign: "justify" },
  clauseTitle: { fontWeight: "bold", marginTop: 8, marginBottom: 3 },
  signatures: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 40,
    gap: 24,
  },
  signatureBlock: { flex: 1, alignItems: "center" },
  signatureLine: {
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: "#334155",
    marginBottom: 4,
  },
  signatureName: { fontWeight: "bold", textAlign: "center" },
  footer: {
    position: "absolute",
    bottom: 22,
    left: 44,
    right: 44,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 7.5,
    color: "#94a3b8",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 6,
  },
});

const Field = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.row} wrap={false}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const ContractPDF = (data: ContractData) => {
  const { company, patient, plan, issueDate } = data;
  const clauses = buildContractClauses(data);
  const companyDisplayName = company.legalName || company.name;

  return (
    <Document title="Contrato de prestación de servicios odontológicos">
      <Page size="LETTER" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.brand}>
            {company.logoUrl && <Image src={company.logoUrl} style={styles.logo} />}
            <View>
              <Text style={styles.companyName}>{companyDisplayName}</Text>
              <Text style={styles.muted}>{orBlank(company.address)}</Text>
              <Text style={styles.muted}>{orBlank(company.phone)}{company.email ? ` | ${company.email}` : ""}</Text>
              <Text style={styles.muted}>Identificación fiscal: {orBlank(company.taxId)}</Text>
            </View>
          </View>
          <View style={styles.docBox}>
            <Text style={styles.docTitle}>N.º de contrato: Borrador</Text>
            <Text style={styles.docMeta}>Fecha de emisión: {issueDate}</Text>
            <Text style={styles.docMeta}>Plan: {orBlank(plan.name)}</Text>
          </View>
        </View>

        <Text style={styles.title}>CONTRATO DE PRESTACIÓN DE SERVICIOS ODONTOLÓGICOS</Text>

        <Text style={styles.sectionTitle}>DATOS DE LAS PARTES</Text>
        <Text style={styles.paragraph}>
          Comparecen, por una parte, <Text style={{ fontWeight: "bold" }}>{companyDisplayName}</Text>, identificada con {orBlank(company.taxId)}, con domicilio en {orBlank(company.address)}{company.locationText ? `, ${company.locationText}` : ""}, representada en este acto por {orBlank(company.representativeName)}, en calidad de {orBlank(company.representativePosition)}, en adelante "la clínica"; y por otra parte, <Text style={{ fontWeight: "bold" }}>{orBlank(patient.fullName)}</Text>, con número de identificación {orBlank(patient.dni)}, con domicilio en {orBlank(patient.address)}{patient.locationText ? `, ${patient.locationText}` : ""}, teléfono {orBlank(patient.phone)}, en adelante "el paciente".
        </Text>

        <Text style={styles.sectionTitle}>RESUMEN DEL PLAN</Text>
        <Field label="Tratamiento:" value={orBlank(plan.name)} />
        <Field label="Inicio:" value={plan.startDate} />
        <Field label="Fin estimado:" value={plan.endDate} />
        <Field label="Duración estimada:" value={plan.durationText} />
        <Field label="Costo total estimado:" value={plan.total} />
        {plan.isFinanced && <Field label="Pago inicial:" value={plan.downPayment} />}
        <Field label="Saldo a financiar:" value={plan.balance} />
        <Field label="Término de pago:" value={plan.paymentTermName} />

        {plan.comments && (
          <>
            <Text style={styles.sectionTitle}>NOTAS DEL PLAN</Text>
            <Text style={styles.paragraph}>{plan.comments}</Text>
          </>
        )}

        <Text style={styles.sectionTitle}>CLÁUSULAS</Text>
        {clauses.map((clause) => (
          <View key={clause.title}>
            <Text style={styles.clauseTitle} wrap={false}>{clause.title}</Text>
            {clause.paragraphs.map((paragraph, index) => (
              <Text key={index} style={styles.paragraph}>{paragraph}</Text>
            ))}
          </View>
        ))}

        <View style={styles.signatures} wrap={false}>
          <View style={styles.signatureBlock}>
            <View style={{ height: 40 }} />
            <View style={styles.signatureLine} />
            <Text style={styles.signatureName}>{orBlank(patient.fullName)}</Text>
            <Text style={styles.muted}>Paciente · ID {orBlank(patient.dni)}</Text>
          </View>
          <View style={styles.signatureBlock}>
            <View style={{ height: 40 }} />
            <View style={styles.signatureLine} />
            <Text style={styles.signatureName}>{orBlank(company.representativeName)}</Text>
            <Text style={styles.muted}>{orBlank(company.representativePosition)} · {companyDisplayName}</Text>
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text>{companyDisplayName}</Text>
          <Text render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
};

export default ContractPDF;
