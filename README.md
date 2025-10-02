# 📦 Instalación de la Extensión de Chrome "Alerta de Producción"

Esta extensión muestra una advertencia en rojo cuando visitas una URL específica, útil para evitar errores en entornos de **producción**.

---

## 📂 Archivos de la extensión
Incluye:

- `manifest.json`
- `content.js`
- `style.css`

También tienes un archivo **ZIP listo para usar**: `extension_alerta_produccion.zip`.

---

## 🔧 Pasos de instalación

1. Descarga y descomprime `extension_alerta_produccion.zip`.
2. Abre Google Chrome.
3. Escribe en la barra de direcciones:
   ```
   chrome://extensions/
   ```
4. Activa el **Modo desarrollador** (arriba a la derecha).
5. Haz clic en **"Cargar descomprimida"**.
6. Selecciona la carpeta donde descomprimiste el ZIP.
7. La extensión aparecerá en la lista y quedará activa.

---

## 📝 Personalización
En el archivo `manifest.json`:

```json
"matches": ["https://url_base/*"]
```

👉 Cambia `"https://url_base/*"` por el dominio o URL donde quieras mostrar el aviso.  
Por ejemplo, si quieres que aparezca en tu sistema de producción:

```json
"matches": ["https://miapp.com/*"]
```

---

## ✅ Resultado esperado
Cuando entres en una página que coincida con el dominio configurado, verás un **banner rojo** arriba con el texto:

```
⚠️ WARNING: TE ENCUENTRAS EN EL ENTORNO DE PRODUCCIÓN ⚠️
```
