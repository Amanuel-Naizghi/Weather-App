import './style.css';
import { fetchData } from './fetch.js';
import {
  loadHeaderImage,
  checkCurrentScale,
} from './DOM.js';

loadHeaderImage();
document.querySelector('#city').value='Asmara';
fetchData('Asmara');

document.querySelector('#my-form').addEventListener('submit', () => {
  const userInput = document.querySelector('#city').value;
  fetchData(userInput);
});
document.querySelector('.set-temp>button').addEventListener('click', () => {
  checkCurrentScale();
});
