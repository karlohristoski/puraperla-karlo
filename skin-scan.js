// Separate AI Skin Scan integration module (SKINIC via a secure backend proxy).
//
// IMPORTANT:
// - Never put SKINIC API keys or secrets in frontend JavaScript.
// - Leave enabled: false until your secure server-side endpoint is deployed and verified.
// - Only send the selected image after explicit user consent.
// - Never send questionnaire answers, age, or skin profiles to the AI service.
// - Never generate fake scores or simulated AI results.

const AI_SCAN_CONFIG = {
  enabled: false,
  endpoint: ''
};

let aiScanInFlight = false;

// Validate that the selected file is a supported image type.
function isSupportedImageFile(file) {
  if (!file || typeof file.type !== 'string') {
    return false;
  }
  return ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
}

// Send an image file to the configured secure SKINIC backend endpoint.
async function analyzeSkinImage(file, hasConsent) {
  if (!hasConsent) {
    return {
      ok: false,
      status: 'no_consent',
      message: 'Потребна е вашата експлицитна согласност пред да започне анализата.'
    };
  }

  if (!isSupportedImageFile(file)) {
    return {
      ok: false,
      status: 'invalid_file',
      message: 'Ве молиме изберете валидна фотографија (JPG, PNG или WEBP).'
    };
  }

  if (aiScanInFlight) {
    return {
      ok: false,
      status: 'busy',
      message: 'Анализата е веќе во тек. Ве молиме почекајте.'
    };
  }

  if (!AI_SCAN_CONFIG.enabled || !AI_SCAN_CONFIG.endpoint) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'AI анализата преку SKINIC сè уште не е поврзана со безбеден сервер. ' +
        'Не се прикажуваат лажни резултати. Можете да продолжите со редовниот прашалник.'
    };
  }

  aiScanInFlight = true;

  try {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(AI_SCAN_CONFIG.endpoint, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 'server_error',
        message: 'Серверот не успеа да ја анализира фотографијата. Можете да продолжите со редовниот прашалник.'
      };
    }

    const data = await response.json();
    if (!data || typeof data !== 'object' || data.error) {
      return {
        ok: false,
        status: 'api_error',
        message: 'Не добивме валиден одговор од AI анализата. Можете да продолжите со редовниот прашалник.'
      };
    }

    return {
      ok: true,
      status: 'success',
      data
    };
  } catch (error) {
    return {
      ok: false,
      status: 'network_error',
      message: 'Не можеме да се поврземе со сервисот за AI анализа. Можете да продолжите со редовниот прашалник.'
    };
  } finally {
    aiScanInFlight = false;
  }
}

const PuraPerlaSkinScan = {
  config: AI_SCAN_CONFIG,
  isSupportedImageFile,
  analyzeSkinImage
};
