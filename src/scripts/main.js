'use strict';

const logo = document.querySelector('.logo')
const body = document.querySelector('body')

const handler = (type) => {
  const div = document.createElement('div')
  const p = document.createElement('p')
  if (type === 'success') {
    div.classList.add('message')
    p.textContent = `Promise was resolved!`
  } else {
    div.classList.add('message', 'error-message')
    p.textContent = `Promise was rejected!`
  }
  div.append(p)
  body.append(div)

  setTimeout(() => {
    div.remove()
  },3000)
}

const promise1 = new Promise((resolve, reject) => {
  if (!logo) {
    reject('logo not funded')
    return;
  }

  logo.addEventListener('click', () => {
    resolve('success')
  })
})

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject('No time left')
  },3000)
})


promise1.then(handler).catch(handler);
promise2.then(handler).catch(handler);
