
const url = 'https://jsonplaceholder.typicode.com/posts'

   window.onload = function() 
{
  $('#popUp').hide()
  getObjects()
 }

                
function loadObjects(url) {
    return fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error('Error: ' + response.status);
        }
        return response.json();
      });
  }
  

  loadObjects('https://jsonplaceholder.typicode.com/photos')
    .then(data => {
      console.log('Usuarios:', data);
    })
    .catch(error => {
      console.error('Error:', error);
    });


                
 function addObject() 
{
  return new Promise(function(resolve, reject) {
    var request = new XMLHttpRequest()
       request.open('POST', url)
         request.setRequestHeader('Content-Type', 'application/json')
          var object = JSON.stringify({
           'title': document.getElementById('title').value,
        'userId': document.getElementById('userId').value
 })
    request.onload = function() {
    if (request.status == 201) {
     resolve(request.response)
    } else {
     reject(Error(request.statusText))
   }
    }
     request.onerror = function() {
      reject(Error('Error: unexpected network error.'))
   }
     request.send(object)
      })
       }

 function removeObject(id) 
{
  return new Promise(function(resolve, reject) {
    var request = new XMLHttpRequest()
     request.open('DELETE', url + `/${id}`)
      request.onload = function() {
        if (request.status == 200) {
          resolve(request.response)
  } else

{
  reject(Error(request.statusText))
 }
  }
    request.onerror = function() {
    reject(Error('Error: unexpected network error.'))
  }
   request.send()
  })
 }

 function modifyObject() {
  return new Promise(function(resolve, reject) {
    var request = new XMLHttpRequest()
     request.open('PATCH', url + `/${document.getElementsByName('id2')[0].value}`)
      request.setRequestHeader('Content-Type', 'application/json')
       var object = JSON.stringify({
         'title': document.getElementsByName('title2')[0].value,
         'userId': document.getElementsByName('userId2')[0].value
 })

 request.onload = function() {
  if (request.status == 200) {
   resolve(request.response)
  } else 

{
 reject(Error(request.statusText))
 } 

}
 request.onerror = function()
  {
 reject(Error('Error: unexpected network error.'))
  }
  request.send(object)
 })
  
}

                


function getObjects() {
  loadObjects(url)
    .then(response => {
      var tbody = document.querySelector('tbody');
      tbody.innerHTML = '';
      
      
      response.slice(0, 15).forEach(object => {
        insertTr(object, false);
      });
    })
    .catch(reason => {
      console.error(reason);
    });
}


 function saveObject() 
{
 if (document.getElementById('title').value.trim() !== '' &&
  document.getElementById('userId').value.trim() !== '') {
  addObject().then((response) => {
 var object = JSON.parse(response)
  insertTr(object, true)
  }).catch(reason => {
console.error(reason)
})
   }
}

 function deleteObject(object) 
{
 removeObject(object.id).then(() => {
  var rows = document.querySelectorAll('tr')
  rows.forEach(row => {
    if (parseInt(row.getAttribute('id')) === parseInt(object.id)) {
   row.remove()
  clearInputs()
  }
   })
     }).catch(reason => {
     console.error(reason)
    
 })
  }
function updateObject() 
{
 if (document.getElementsByName('title2')[0].value.trim() !== '' &&
    document.getElementsByName('userId2')[0].value.trim() !== '') {
  modifyObject().then(() => {
  var rows = document.querySelectorAll('tr')
  rows.forEach(row => {
  if (row.getAttribute('id') === document.getElementsByName('id2')[0].value) {
  var object = JSON.stringify
({
    'id': document.getElementsByName('id2')[0].value,
   'title': document.getElementsByName('title2')[0].value
 })
row.childNodes[1].innerHTML = document.getElementsByName('title2')[0].value,
row.childNodes[2].innerHTML = document.getElementsByName('userId2')[0].value,
row.childNodes[3].innerHTML = `<button onclick='viewObject(${object})'>VIEW</button>`
row.childNodes[4].innerHTML = `<button onclick='deleteObject(${object})'>DELETE</button>`
}
        })
     $('#popUp').dialog('close')
     clearInputs()
     }).catch(reason => {
     console.error(reason)
        })
      }
  }

              
function insertTr(object, isNew = false) {
    var tbody = document.querySelector('tbody')
    var row = tbody.insertRow()
    row.setAttribute('id', object.id)
  
    var id = row.insertCell()
    id.innerHTML = object.id
  
    var title = row.insertCell()
    title.innerHTML = object.title
  
    var userId = row.insertCell()
    userId.innerHTML = object.userId
  
    if (isNew) {
      var objStr = JSON.stringify({
        id: object.id,
        title: object.title,
        userId: object.userId
      })
  
      var view = row.insertCell()
      view.innerHTML = `<button onclick='viewObject(${objStr})'>VIEW</button>`
  
      var del = row.insertCell()
      del.innerHTML = `<button onclick='deleteObject(${objStr})'>DELETE</button>`
    } else {
      
      row.insertCell() 
      row.insertCell() 
    }
  


    clearInputs()
  
}              
function viewObject(object) 
{
document.getElementsByName('id2')[0].value = object.id
document.getElementsByName('title2')[0].value = object.title
document.getElementsByName('userId2')[0].value = object.userId
$('#popUp').dialog({
closeText: ''
  }).css('font-size', '15px')
}

 function clearInputs() 
{
     document.getElementById('title').value = ''
     document.getElementById('userId').value = ''
     document.getElementById('title').focus()
}
