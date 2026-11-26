# Proyecto React: Login, Suma, Calculadora Full-Screen, Consumo de API (Debounce + Modal) y Formulario (React Hook Form + Zod)

Repositorio colaborativo basado en el diagrama de arquitectura de clase. La aplicación inicia con una pantalla de **Login** que mediante **condición de componente** desbloquea un **Menú Principal** con navegación hacia 4 páginas independientes.

---

## Arquitectura del Flujo (Según Pizarra)

```mermaid
flowchart LR
    Login["LoginPage (/login)<br/>Username + Pass + Button"] -->|Condición de Componente| Menu["MenuPage (/menu)<br/>SUM | Calculator | Api | Form"]
    Menu --> Sum["SumPage (/sum)<br/>Num 1 + Num 2 -> Resultado"]
    Menu --> Calc["CalculatorPage (/calculator)<br/>100vw x 100vh Full Screen"]
    Menu --> Api["ApiPage (/api)<br/>Buscador Debounce + Grilla + Modal [X]"]
    Menu --> Form["FormPage (/form)<br/>React Hook Form + Zod"]
```

---

## Instalación y Ejecución Local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/NeyAlejandro/suma-y-calculadora-react.git
   cd suma-y-calculadora-react
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar servidor de desarrollo:
   ```bash
   npm run dev
   ```

---

## Distribución Super Específica de Tareas (3 Integrantes)

Cada integrante tiene su propia rama sugerida y sus propios archivos asignados para **evitar conflictos de Git (merge conflicts)**.

---

### Integrante 1: `@NeyAlejandro`
**Rama de trabajo:** `feature/login-menu-suma`  
**Archivos asignados:** `src/App.jsx`, `src/pages/LoginPage.jsx`, `src/pages/MenuPage.jsx`, `src/pages/SumPage.jsx`

#### Tareas Específicas:
1. **Pantalla de Login (`src/pages/LoginPage.jsx`) y Condición de Componente (`src/App.jsx`):**
   - Construir el formulario de acceso tal como está en el primer bloque de la pizarra: input `Username`, input `Pass` (`type="password"`) y botón `Button (Login)`.
   - Validar que ambos campos no estén vacíos antes de permitir el ingreso (mostrar mensaje de alerta/error si intentan entrar en blanco).
   - Manejar el estado `isAuthenticated` en `App.jsx` para que, por **condición de componente**, ningún usuario pueda entrar a `/menu`, `/sum`, `/calculator`, `/api` o `/form` sin haberse autenticado primero.
2. **Menú Principal (`src/pages/MenuPage.jsx`):**
   - Replicar el segundo cuadro de la pizarra con los 4 botones verticales: **`SUM`**, **`Calculator`**, **`Api`**, **`Form`**, además de un botón para **Cerrar Sesión**.
3. **Página de Suma de Dos Números (`src/pages/SumPage.jsx`):**
   - Replicar el tercer cuadro superior de la pizarra:
     - Dos inputs numéricos lado a lado: `[Num 1]` y `[Num 2]`.
     - Abajo: caja de visualización `[Resultado]` y `[Button]` para ejecutar la suma (más botón opcional de limpiar).
   - Validar que solo se procesen números válidos y manejar decimales o negativos correctamente.

---

### Integrante 2: `@JuanZzz4`
**Rama de trabajo:** `feature/calculadora-y-api`  
**Archivos asignados:** `src/pages/CalculatorPage.jsx`, `src/pages/ApiPage.jsx`

#### Tareas Específicas:
1. **Página de Calculadora a Pantalla Completa (`src/pages/CalculatorPage.jsx`):**
   - **Requisito obligatorio:** La calculadora debe ocupar **toda la pantalla (`100vw` x `100vh`)** sin bordes vacíos innecesarios, adaptándose con CSS Grid / Flexbox.
   - Replicar exactamente el diseño del bloque derecho de la pizarra:
     - Display grande superior que muestre la operación actual y el resultado.
     - Botones: `[Reset]`, `[÷]`, `[×]`, `[-]`, `[+]`, `[=]`, dígitos del `0` al `9`, botón doble cero `[00]` y punto decimal `[.]`.
   - Implementar funciones básicas completas: suma, resta, multiplicación, división (con validación de división por cero) y reinicio (`Reset`).
   - Incluir un botón discreto en la barra superior para volver al `/menu`.
2. **Página de Consumo de API con Debounce y Modal (`src/pages/ApiPage.jsx`):**
   - Consumir una API pública (ej. **PokéAPI** `https://pokeapi.co/api/v2/pokemon` o **Star Wars SWAPI** / **Rick and Morty API**).
   - Replicar el bloque central-inferior de la pizarra:
     - **Buscador con Debounce (`[Debounce | 🔍]`):** Implementar un retardo (`setTimeout` en `useEffect` de 400ms–500ms) para que la búsqueda filtre resultados cuando el usuario termine de escribir, evitando llamadas excesivas por cada tecla.
     - **Grilla de Tarjetas (Cards):** Mostrar los resultados en tarjetas con su imagen y nombre/datos principales.
     - **Modal de Detalle (`[X]`):** Al hacer clic en cualquier tarjeta, abrir el recuadro modal dibujado abajo a la derecha de la pizarra, mostrando la imagen grande a la izquierda, las líneas de detalle/estadísticas a la derecha y el botón **`[X]`** en la esquina superior derecha para cerrarlo.

---

### Integrante 3: `@CristoferCaleroC`
**Rama de trabajo:** `feature/formulario-rhf-zod`  
**Archivos asignados:** `src/pages/FormPage.jsx` (y estilos/componentes auxiliares del formulario)

#### Tareas Específicas:
1. **Página de Formulario Avanzado con React Hook Form + Zod (`src/pages/FormPage.jsx`):**
   - Utilizar **`react-hook-form`**, **`zod`** y **`@hookform/resolvers/zod`** (ya instalados en `package.json`).
   - Replicar todos los controles dibujados en la esquina inferior izquierda de la pizarra:
     1. **Checkbox (`☑`) y Radio Buttons (`○ ○ ○`):** Al menos un grupo de opciones tipo radio (ej. rol, género o prioridad) y casillas de verificación (checkbox de términos o intereses múltiples).
     2. **Text Box (Inputs de texto):** Campos de texto (ej. Nombre completo, Correo electrónico, Edad/Teléfono) con validación estricta en Zod.
     3. **Select / Dropdown (`[ v ]`):** Menú desplegable con opciones seleccionables (ej. País, Carrera o Categoría) validado con Zod.
     4. **TextArea (`[ TextArea ]`):** Área de texto multilínea (ej. Comentarios o Descripción) con validación de longitud mínima y máxima en Zod.
     5. **Botón `[Submit]`:** Al enviar el formulario:
        - Si hay errores, mostrar los mensajes de validación de Zod debajo de cada campo en color rojo.
        - Si es válido, mostrar en pantalla una tarjeta o resumen con los datos enviados y permitir limpiar/resetear el formulario (`reset()`).

---

## Flujo de Trabajo en Git para el Equipo

1. Cada integrante cambia a su rama antes de programar:
   - `@NeyAlejandro`: `git checkout -b feature/login-menu-suma`
   - `@JuanZzz4`: `git checkout -b feature/calculadora-y-api`
   - `@CristoferCaleroC`: `git checkout -b feature/formulario-rhf-zod`
2. Subir avances:
   ```bash
   git add .
   git commit -m "feat: descripcion de la tarea completada"
   git push -u origin <nombre-de-tu-rama>
   ```
3. Crear un **Pull Request** en GitHub hacia la rama `main` vinculando el **Issue** correspondiente.
