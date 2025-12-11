import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// Configuración de Supabase
const supabaseUrl = "https://hglpmctzrxjgrvatfpwr.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhnbHBtY3R6cnhqZ3J2YXRmcHdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNTAxMTMsImV4cCI6MjA3NzkyNjExM30._0nQMtY1RJxRY1eB3BTfJsg_BSGyKK0dgX5xY1t_xlI";

const supabase = createClient(supabaseUrl, supabaseKey);
console.log("✅ Conexión establecida con Supabase");

document.getElementById("btnLogin").addEventListener("click", async () => {
  const correo = document.getElementById("correo").value.trim();
  const clave = document.getElementById("clave").value.trim();
  const mensaje = document.getElementById("mensaje");

  mensaje.textContent = "";
  if (!correo || !clave) {
    mensaje.textContent = "Por favor, complete todos los campos.";
    mensaje.style.color = "red";
    return;
  }

  console.log("🔎 Verificando credenciales en Supabase...");

  const { data, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("correo", correo)
    .eq("clave", clave)
    .single();

  if (error || !data) {
    mensaje.textContent = "Credenciales incorrectas.";
    mensaje.style.color = "red";
    console.error("❌ Error:", error?.message);
  } else {
    console.log("✅ Usuario encontrado:", data);
    mensaje.textContent = `Bienvenido ${data.nombre}`;
    mensaje.style.color = "#0078d7";

    localStorage.setItem("usuario", JSON.stringify(data));

    // Redirección según rol
    setTimeout(() => {
      if (data.rol === "supervisor") {
        window.location.href = "panel/supervisor/index.html";
      } else {
        window.location.href = "panel/chofer/index.html";
      }
    }, 1200);
  }
});
