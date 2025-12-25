# n8n-nodes-latam-identity

![Identity](https://img.shields.io/badge/Identity-059669?style=for-the-badge&logo=shield&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

Nodos n8n para validación de identidad y KYC en Latinoamérica.

## 🌎 Países Soportados

| País | Documento | Validar | Formatear | Consultar API |
|------|-----------|---------|-----------|---------------|
| 🇨🇱 Chile | RUT | ✅ | ✅ | ✅ SII |
| 🇨🇱 Chile | DICOM | - | - | ✅ Equifax |
| 🇲🇽 México | CURP | ✅ | ✅ | - |
| 🇲🇽 México | RFC | ✅ | - | - |
| 🇦🇷 Argentina | CUIT/CUIL | ✅ | ✅ | - |
| 🇨🇴 Colombia | Cédula | ✅ | - | - |
| 🇨🇴 Colombia | NIT | ✅ | - | - |
| 🇵🇪 Perú | DNI | ✅ | - | - |
| 🇵🇪 Perú | RUC | ✅ | - | - |

## ⚡ Funcionalidades

### 🇨🇱 Chile
- **Validar RUT**: Verifica formato y dígito verificador
- **Formatear RUT**: Convierte a formato con puntos y guión
- **Consultar SII**: Obtiene información tributaria (requiere credenciales)
- **Verificar DICOM**: Consulta deuda comercial (requiere contrato Equifax)

### 🇲🇽 México
- **Validar CURP**: Verifica formato de 18 caracteres
- **Validar RFC**: Verifica formato persona física o moral
- **Decodificar CURP**: Extrae fecha nacimiento, género, estado

### 🇦🇷 Argentina
- **Validar CUIT/CUIL**: Verifica formato y dígito verificador
- **Formatear CUIT**: Convierte a formato XX-XXXXXXXX-X
- **Tipo CUIT**: Identifica persona física o jurídica

### 🇨🇴 Colombia
- **Validar Cédula**: Verifica formato (6-10 dígitos)
- **Validar NIT**: Verifica formato y dígito verificador

### 🇵🇪 Perú
- **Validar DNI**: Verifica formato (8 dígitos)
- **Validar RUC**: Verifica formato y dígito verificador

## 🔧 Instalación

```bash
npm install n8n-nodes-latam-identity
```

## 📖 Ejemplos de Uso

### Validación de clientes en onboarding
```
Webhook → LATAM Identity (Validate RUT) → IF Valid → Create Customer
```

### KYC automatizado
```
Form Trigger → LATAM Identity (Validate) → LATAM Identity (Consult SII) → Store Results
```

### Validación masiva
```
Spreadsheet → Loop → LATAM Identity (Validate) → Filter Invalid → Send Alert
```

## 🔐 Configuración de Credenciales

### SII Chile
Para consultas al SII se requiere:
- RUT de empresa
- Clave de acceso SII
- Certificado digital (opcional)

### DICOM / Equifax
Para consultas DICOM se requiere contrato comercial con Equifax Chile.

## 📋 Algoritmos de Validación

### RUT Chile (Módulo 11)
```
Multiplicadores: 2,3,4,5,6,7 (cíclico desde derecha)
DV: 11 - (suma % 11), donde 10=K, 11=0
```

### CUIT Argentina (Módulo 11)
```
Multiplicadores: 5,4,3,2,7,6,5,4,3,2 (desde izquierda)
DV: 11 - (suma % 11)
```

### NIT Colombia
```
Multiplicadores: Primos 3,7,13,17,19,23,29,37... (desde derecha)
DV: 11 - (suma % 11), si >1
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas!

1. Fork el repositorio
2. Crea tu feature branch
3. Commit tus cambios
4. Push a la branch
5. Abre un Pull Request

## 📄 Licencia

MIT © [Manuel Reyes Bravo](https://github.com/Manuelreyesbravo)

## 🔗 Links

- [SII Chile](https://www.sii.cl/)
- [SAT México](https://www.sat.gob.mx/)
- [AFIP Argentina](https://www.afip.gob.ar/)
- [DIAN Colombia](https://www.dian.gov.co/)
- [SUNAT Perú](https://www.sunat.gob.pe/)

---

⭐ Si este nodo te es útil, ¡dale una estrella al repositorio!
