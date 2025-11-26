

# 📑 DOCUMENTACIÓN DEL PROYECTO: Pasarela de Pago Segura

## 1. Resumen y Objetivo

Este proyecto implementa la interfaz de una **Pasarela de Pago Segura** utilizando HTML, CSS y JavaScript. El objetivo principal fue crear un formulario de recopilación de datos de compra (**información personal, dirección y tarjeta**) y simular la transacción mostrando una **ventana modal (pop-up)** personalizada de confirmación, en lugar de usar la función `alert()` nativa.

El diseño es **moderno y minimalista** para priorizar la claridad y la confianza del usuario.

| Característica | Implementación |
| :--- | :--- |
| **Tecnologías** | HTML5, CSS3 (Flexbox, Responsive), JavaScript (Vanilla ES6) |
| **Interfaz** | Formulario en tres secciones lógicas |
| **UX Clave** | Ventana Modal de Confirmación de Pago |
| **Funcionalidad JS** | Formato automático de tarjeta y simulación de transacción |

---

## 2. Estructura HTML (`index.html`)

El HTML se organiza en tres secciones (`<section>`) principales dentro de un formulario para agrupar lógicamente los datos requeridos.

### 2.1. Secciones del Formulario

1.  **Información Personal:** Nombre, Apellido y Fecha de Nacimiento.
2.  **Dirección de Envío:** Dirección, Ciudad, Código Postal y País. Los campos se organizan en una grilla mediante clases CSS (`half-width`).
3.  **Datos de Pago:** Recopila el Nombre en la Tarjeta, Número de Tarjeta, Mes/Año de Expiración y CVV. Incluye un bloque de **íconos** (`card-icons`) como referencia visual.

### 2.2. Componente Modal

Al final del cuerpo del documento se incluye la estructura de la ventana modal:

* **`.modal-overlay`:** El fondo oscuro y la capa contenedora, oculta por defecto (`hidden-modal`).
* **`.modal-content`:** La caja flotante que contiene el mensaje de éxito, el icono (`✅`) y el botón para cerrar.

---

## 3. Estilos CSS (`style.css`)

El CSS se enfoca en un diseño limpio y utiliza Flexbox para crear una **grilla responsive** en el formulario, además de la estilización completa de la ventana modal.

### 3.1. Layout del Formulario

* **Contenedor (`.payment-container`):** Centrado en la pantalla con sombras suaves.
* **Grilla Interna:** Se utiliza `display: flex` y `flex-wrap: wrap` en `.form-section` junto con las clases de ancho (`full-width`, `half-width`, `third-width`) para crear una estructura de columnas adaptable a diferentes tamaños de pantalla.

### 3.2. Estilización de la Ventana Modal

| Clase CSS | Función Principal | Detalle |
| :--- | :--- | :--- |
| **`.modal-overlay`** | Control de Visibilidad | Fija la posición, aplica el fondo semitransparente (`rgba(0,0,0,0.6)`) y utiliza `z-index: 1000` para superponerse. |
| **`.modal-content`** | Estética | Aplica `border-radius`, sombras y usa la animación **`@keyframes fadeInScale`** para una aparición suave y profesional. |
| **`.modal-icon`** | Éxito | Muestra el gran icono `✅` de color verde (`--accent-color`), reforzando visualmente el éxito de la transacción. |

---

## 4. Lógica JavaScript (`script.js`)

El JavaScript maneja la interactividad, la validación de formato y la simulación del flujo de pago.

### 4.1. Funciones de la Interfaz

* **`formatCardNumber(event)`:** Implementa la lógica para insertar automáticamente espacios en el número de tarjeta (e.g., `XXXX XXXX XXXX XXXX`) mientras el usuario escribe, mejorando la legibilidad y UX.
* **`openModal(message)` / `closeModal()`:** Funciones dedicadas a gestionar la clase **`hidden-modal`** en el *overlay*, controlando la visibilidad de la ventana.

### 4.2. Flujo de Transacción (`handlePayment`)

1.  **Prevención del Submit:** `event.preventDefault()` detiene la recarga de la página.
2.  **Validación:** Se realiza una verificación básica del número de tarjeta (16 dígitos).
3.  **Simulación de Proceso:** Se utiliza `setTimeout()` para simular un tiempo de procesamiento de 2 segundos. Durante este tiempo, el botón se deshabilita y cambia su texto a "Procesando...".
4.  **Confirmación:** Después del tiempo de espera, se llama a **`openModal()`** con el mensaje de éxito, proporcionando la confirmación de pago de manera estilizada y profesional.
5.  **Cierre:** El formulario se limpia (`paymentForm.reset()`) cuando el usuario cierra la ventana modal.