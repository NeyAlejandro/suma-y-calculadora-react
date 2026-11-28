import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  radioOption: z.enum(["opcion1", "opcion2", "opcion3"], {
    errorMap: () => ({ message: "Selecciona una opción" }),
  }),
  checkboxes: z
    .array(z.string())
    .min(1, "Selecciona al menos una casilla"),
  accepted: z
    .boolean()
    .refine((val) => val === true, "Debes aceptar este campo"),
  name: z
    .string()
    .trim()
    .min(3, "Mínimo 3 caracteres"),
  email: z
    .string()
    .trim()
    .email("Correo inválido"),
  selectOption: z
    .string()
    .min(1, "Selecciona un elemento de la lista"),
  textArea: z
    .string()
    .trim()
    .min(10, "Escribe al menos 10 caracteres")
    .max(300, "Máximo 300 caracteres"),
});

const RADIO_ITEMS = [
  { value: "opcion1", label: "Opción 1" },
  { value: "opcion2", label: "Opción 2" },
  { value: "opcion3", label: "Opción 3" },
];

const CHECKBOX_ITEMS = [
  { value: "itemA", label: "Casilla A" },
  { value: "itemB", label: "Casilla B" },
];

const SELECT_ITEMS = [
  { value: "elemento1", label: "Elemento 1" },
  { value: "elemento2", label: "Elemento 2" },
  { value: "elemento3", label: "Elemento 3" },
];

export default function FormPage() {
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      radioOption: "opcion1",
      checkboxes: [],
      accepted: false,
      name: "",
      email: "",
      selectOption: "",
      textArea: "",
    },
  });

  const onSubmit = (data) => {
    setSubmittedData(data);
  };

  const handleReset = () => {
    reset();
    setSubmittedData(null);
  };

  return (
    <div className="page-container">
      <div className="card" style={styles.card}>
        <div style={styles.header}>
          <h1 style={{ margin: 0 }}>Formulario Completo (React Hook Form + Zod)</h1>
          <Link to="/menu" className="btn btn-secondary">
            Volver al Menú
          </Link>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate style={styles.form}>
          <div style={styles.row}>
            <div style={styles.box}>
              <span style={styles.label}>Radio Buttons</span>
              <div style={styles.inlineGroup}>
                {RADIO_ITEMS.map((item) => (
                  <label key={item.value} style={styles.choice}>
                    <input
                      type="radio"
                      value={item.value}
                      {...register("radioOption")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              {errors.radioOption && (
                <p style={styles.error}>{errors.radioOption.message}</p>
              )}
            </div>

            <div style={styles.box}>
              <span style={styles.label}>Checkboxes</span>
              <div style={styles.inlineGroup}>
                {CHECKBOX_ITEMS.map((item) => (
                  <label key={item.value} style={styles.choice}>
                    <input
                      type="checkbox"
                      value={item.value}
                      {...register("checkboxes")}
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              {errors.checkboxes && (
                <p style={styles.error}>{errors.checkboxes.message}</p>
              )}

              <label style={{ ...styles.choice, marginTop: "8px" }}>
                <input type="checkbox" {...register("accepted")} />
                <span>Aceptar campo obligatorio</span>
              </label>
              {errors.accepted && (
                <p style={styles.error}>{errors.accepted.message}</p>
              )}
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label htmlFor="name" style={styles.label}>
                Nombre
              </label>
              <input
                id="name"
                type="text"
                placeholder="Tu nombre"
                {...register("name")}
                style={styles.input}
              />
              {errors.name && (
                <p style={styles.error}>{errors.name.message}</p>
              )}
            </div>

            <div style={styles.field}>
              <label htmlFor="email" style={styles.label}>
                Correo
              </label>
              <input
                id="email"
                type="email"
                placeholder="correo@dominio.com"
                {...register("email")}
                style={styles.input}
              />
              {errors.email && (
                <p style={styles.error}>{errors.email.message}</p>
              )}
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label htmlFor="selectOption" style={styles.label}>
                Select [ v ]
              </label>
              <select
                id="selectOption"
                {...register("selectOption")}
                style={styles.input}
              >
                <option value="">Selecciona una opción</option>
                {SELECT_ITEMS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              {errors.selectOption && (
                <p style={styles.error}>{errors.selectOption.message}</p>
              )}
            </div>

            <div style={styles.field}>
              <label htmlFor="textArea" style={styles.label}>
                [ TextArea ]
              </label>
              <textarea
                id="textArea"
                rows={4}
                placeholder="Escribe al menos 10 caracteres..."
                {...register("textArea")}
                style={{ ...styles.input, resize: "vertical" }}
              />
              {errors.textArea && (
                <p style={styles.error}>{errors.textArea.message}</p>
              )}
            </div>
          </div>

          <div style={styles.submitRow}>
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>

        {submittedData && (
          <div style={styles.resultBox}>
            <h3 style={{ marginTop: 0 }}>Datos enviados</h3>
            <pre style={styles.pre}>{JSON.stringify(submittedData, null, 2)}</pre>
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-secondary"
              style={{ marginTop: "10px" }}
            >
              Limpiar formulario
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: "100%",
    maxWidth: "820px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "1.5rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "14px",
    alignItems: "start",
  },
  box: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontWeight: 600,
    fontSize: "0.92rem",
  },
  input: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid rgba(255, 255, 255, 0.22)",
    backgroundColor: "rgba(15, 23, 42, 0.7)",
    color: "#ffffff",
    fontSize: "0.95rem",
  },
  inlineGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },
  choice: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "0.9rem",
    cursor: "pointer",
  },
  error: {
    margin: 0,
    color: "#f87171",
    fontSize: "0.82rem",
    fontWeight: 500,
  },
  submitRow: {
    display: "flex",
    justifyContent: "flex-end",
  },
  resultBox: {
    marginTop: "20px",
    padding: "16px",
    borderRadius: "8px",
    border: "1px solid #22c55e",
    backgroundColor: "rgba(15, 23, 42, 0.6)",
  },
  pre: {
    margin: 0,
    overflowX: "auto",
    fontSize: "0.85rem",
  },
};