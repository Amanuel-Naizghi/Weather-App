import { importDataToDom, clearPreviousContents } from './DOM.js';

async function fetchData(city) {
  const status = document.querySelector('#status');
  const submit = document.querySelector('#my-form button');
  status.textContent = 'Loading forecast?';
  submit.disabled = true;
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?unitGroup=metric&key=VFS2WWLFWATZWDP439374ZTZY&contentType=json`,
      { mode: 'cors' },
    );
    if (!response.ok) throw new Error('Weather could not be found. Check the city and try again.');
    const data = await response.json();
    clearPreviousContents();
    importDataToDom(data);
    status.textContent = '';
  } catch (err) {
    status.textContent = err.message === 'Failed to fetch' ? 'Unable to load weather. Check your connection and try again.' : err.message;
  } finally {
    submit.disabled = false;
  }
}

function getCurrentDayInfo(dateInfo) {
  const dayData = new Date(`${dateInfo}T00:00:00`);
  const day = dayData.getDate();
  const month = dayData.getMonth() + 1;
  const year = dayData.getFullYear();

  const getActualDayMonthYear = () => {
    const date = new Date(year, month - 1, day);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleString('en-US', options);
  };

  const getActualDayMonth = () => {
    const date = new Date(year, month - 1, day);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleString('en-US', options);
  };

  const getDayName = () => {
    const date = new Date(`${dateInfo}T00:00:00`);
    return date.toLocaleString('en-US', { weekday: 'long' });
  };

  return { getDayName, getActualDayMonthYear, getActualDayMonth };
}

function timeFormatter(time) {
  const myTime = time.slice(0, 5);
  let myHour = myTime.slice(0, 2);
  const myMinute = myTime.slice(3, 5);
  let timeIndicator;

  if (myHour > 12) {
    myHour -= 12;
    timeIndicator = 'Pm';
  } else if (myHour === '12') {
    timeIndicator = 'Pm';
  } else {
    timeIndicator = 'Am';
  }

  if (myHour === '00') myHour = 12;
  const myNewTime = `${myHour}:${myMinute}`;
  return { myNewTime, timeIndicator };
}

export { fetchData, getCurrentDayInfo, timeFormatter };
