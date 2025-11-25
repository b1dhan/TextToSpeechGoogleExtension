document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('convertButton').addEventListener('click', convertToSpeech);
});

async function convertToSpeech() {
  const apiKey = '417415e2fcc84200add4eeb57e79d628';
  const apiUrl = 'https://voicerss-text-to-speech.p.rapidapi.com/?key=' + apiKey;

  const textToConvert = document.getElementById('textToSpeech').value.trim();

  if (!textToConvert) {
    alert('Please enter text to convert to speech.');
    return;
  }

  const options = {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'X-RapidAPI-Key': '4f20661ee8msh51c354d44d793a3p1d7aa6jsn65b2d238fb8a',
      'X-RapidAPI-Host': 'voicerss-text-to-speech.p.rapidapi.com'
    },
    body: new URLSearchParams({
      src: textToConvert,
      hl: 'en-us',
      r: '0',
      c: 'mp3',
      f: '8khz_8bit_mono'
    })
  };

  try {
    const response = await fetch(apiUrl, options);

    if (!response.ok) {
      throw new Error('Failed to convert text to speech. Please try again.');
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);

    const audio = new Audio(url);
    audio.play();
  } catch (error) {
    console.error('Error:', error);
    alert('Error occurred while converting text to speech.');
  }
}

