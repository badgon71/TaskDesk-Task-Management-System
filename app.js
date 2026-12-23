const $ = selector => document.querySelector(selector);
const stages = ['To do', 'In progress', 'Done'];
const key = 'taskdesk-v1';
const modal = $('dialog');
let editing = null;
let tasks = [
  {title:'Test the contact form', priority:'High', status:'To do'},
  {title:'Prepare project screenshots', priority:'Low', status:'To do'},
  {title:'Review mobile navigation', priority:'Medium', status:'In progress'},
  {title:'Design the home page', priority:'High', status:'Done'}
];

function warn() {
  $('#storage').textContent = 'Storage unavailable';
  $('#notice').textContent = 'Browser storage unavailable. Changes may be lost on reload.';
}
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved) && saved.every(t => t && typeof t.title === 'string'
      && stages.includes(t.status) && ['High','Medium','Low'].includes(t.priority))) tasks = saved;
} catch { warn(); }

function save() {
  try { localStorage.setItem(key, JSON.stringify(tasks));
    $('#storage').textContent = 'Saved in this browser';
    $('#notice').textContent = '';
  }
  catch { warn(); }
  render();
}

function visibleTasks(list, query, priority) {
  return list.filter(t => t.title.toLowerCase().includes(query.trim().toLowerCase())
    && (!priority || t.priority === priority));
}

function render() {
  const done = tasks.filter(t => t.status === 'Done').length;
  $('#count').textContent = done + ' of ' + tasks.length + ' complete';
  $('#meter').max = tasks.length || 1;
  $('#meter').value = done;
  const visible = visibleTasks(tasks, $('#search').value, $('#filter').value);
  $('#summary').textContent = 'Showing ' + visible.length + ' of ' + tasks.length + (tasks.length === 1 ? ' task' : ' tasks');
  $('#board').replaceChildren();
  for (const stage of stages) {
    const column = document.createElement('div');
    column.className = 'column';
    const group = visible.filter(t => t.status === stage);
    const heading = document.createElement('h2');
    heading.textContent = stage + ' (' + group.length + ')';
    column.append(heading);
    if (!group.length) column.append('No tasks to display');
    for (const task of group) {
      const card = $('template').content.firstElementChild.cloneNode(true);
      card.querySelector('h3').textContent = task.title;
      const badge = card.querySelector('small');
      badge.textContent = badge.className = task.priority;
      const menu = card.querySelector('select');
      menu.value = task.status;
      menu.onchange = () => { task.status = menu.value; save(); };
      const [edit, remove] = card.querySelectorAll('button');
      edit.onclick = () => openForm(task);
      remove.onclick = () => {
        if (confirm('Delete “' + task.title + '”?')) {
          tasks = tasks.filter(t => t !== task);
          save();
        }
      };
      column.append(card);
    }
    $('#board').append(column);
  }
}

function openForm(task) {
  editing = task;
  $('#heading').textContent = task ? 'Edit task' : 'New task';
  $('#title').value = task ? task.title : '';
  $('#priority').value = task ? task.priority : 'Medium';
  $('#status').value = task ? task.status : 'To do';
  modal.showModal();
  $('#title').focus();
}

$('form').onsubmit = event => {
  event.preventDefault();
  const item = {title: $('#title').value.trim(), priority: $('#priority').value, status: $('#status').value};
  if (!item.title) return;
  if (editing) Object.assign(editing, item);
  else tasks.unshift(item);
  $('#search').value = $('#filter').value = '';
  modal.close();
  save();
};
$('#add').onclick = () => openForm(null);
$('#cancel').onclick = () => modal.close();
$('#search').oninput = render;
$('#filter').onchange = render;
render();
