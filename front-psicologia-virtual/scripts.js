/*
  --------------------------------------------------------------------------------------
  Função para obter a lista existente do servidor via requisição GET
  --------------------------------------------------------------------------------------
*/
const getList = async () => {
  let url = 'http://127.0.0.1:5000/diarios';
  fetch(url, {
    method: 'get',
  })
    .then((response) => response.json())
    .then((data) => {
      data.diarios.forEach(item => {
        insertList(item.descricao, item.nota, item.data_insercao, item.id);
        diarios.push(item);
      });
    })
    .catch((error) => {
      console.error('Error:', error);
    });
}

/*
  --------------------------------------------------------------------------------------
  Chamada da função para carregamento inicial dos dados
  --------------------------------------------------------------------------------------
*/
var diarios = [];
var idEdit = 0;
getList()

/*
  --------------------------------------------------------------------------------------
  Função para colocar um item na lista do servidor via requisição POST
  --------------------------------------------------------------------------------------
*/
const postItem = async (descricao, nota) => {
  const formData = new FormData();
  formData.append('descricao', descricao);
  formData.append('nota', nota);

  let url = 'http://127.0.0.1:5000/diario';
  fetch(url, {
    method: 'post',
    body: formData
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error:', error);
    });
}

/*
  --------------------------------------------------------------------------------------
  Função para editar um item na lista do servidor 
  --------------------------------------------------------------------------------------
*/
const editItem = async (id, descricao, nota) => {
  const formData = new FormData();
  formData.append('id', id);
  formData.append('descricao', descricao);
  formData.append('nota', nota);

  let url = 'http://127.0.0.1:5000/diario';
  fetch(url, {
    method: 'put',
    body: formData
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error:', error);
    });
}


/*
  --------------------------------------------------------------------------------------
  Função para deletar um item da lista do servidor via requisição DELETE
  --------------------------------------------------------------------------------------
*/
const deleteItem = (item) => {
  let url = 'http://127.0.0.1:5000/diario?id=' + item;
  fetch(url, {
    method: 'delete'
  })
    .then((response) => {
      if (response.ok) {
        alert("Registro excluído!");
        location.reload();
      } else {
        alert("Falha na exclusão.");
        console.error('Erro ao deletar');
      }
    })
    .catch((error) => {
      console.error('Error:', error);
    });
}

/*
  --------------------------------------------------------------------------------------
  Função para adicionar um novo item com descrição e nota
  --------------------------------------------------------------------------------------
*/
const saveItem = () => {
  let descricao = document.getElementById("descricao").value;
  let nota = document.getElementById("nota").value;

  if (descricao === '') {
    alert("Descreva algo sobre seus sentimentos no momento.");
  } else {
    if (idEdit === 0) {
      postItem(descricao, nota);
      alert("Registro gravado com sucesso!");
      location.reload();
    } else {
      editItem(idEdit, descricao, nota);
      alert("Registro gravado com sucesso!");
      location.reload();
    }
  }
}

/*
  --------------------------------------------------------------------------------------
  Função para iniciar a alteração de um registro
  --------------------------------------------------------------------------------------
*/

const prepareToEditItem = (id) => {
  idEdit = id;
  var diarioEditado = diarios.find(x => x.id == id);

  var descricao = document.getElementById("descricao");
  var nota = document.getElementById("nota");

  descricao.innerText = diarioEditado.descricao;
  nota.value = diarioEditado.nota;

  changeValue(nota);

  window.scrollTo(0, 0);
}

/*
  --------------------------------------------------------------------------------------
  Função para inserir items na lista apresentada
  --------------------------------------------------------------------------------------
*/
const insertList = (descricao, nota, data_insercao, id) => {
  var areaLista = document.getElementById('diariasRegistradas');

  var corNota = obterCor(nota);

  var html = `
    <div class="row justify-content-center mt-4 mb-2">
      <section class="estilo-card col-sm-12 col-md-6">
        <div class="row">
          <div class="col-sm-6">
            <strong>${data_insercao}</strong>
          </div>
          <div class="col-sm-6">
            <span class="badge rounded-pill ${corNota}">${nota}</span>
          </div>
          <div class="col-sm-12 mt-3">
            ${descricao}
          </div>
          <div class="col-sm-12 mt-3 text-end">
            <button type="button" class="btn btn-warning">
              <i class="material-icons" onclick="prepareToEditItem(${id})">edit</i>
            </button>
            <button type="button" class="btn btn-danger">
              <i class="material-icons" onclick="deleteItem(${id})">delete</i>
            </button>
          </div>
        </div>
      </section>
    </div>
  `;

  areaLista.innerHTML += html;
}

/*
  --------------------------------------------------------------------------------------
  Função para alterar o valor da nota
  --------------------------------------------------------------------------------------
*/
const changeValue = (nota) => {
  var areaNota = document.getElementById('display-nota');
  var corNota = obterCor(nota.value);

  areaNota.classList.remove(
    'bg-danger',
    'bg-warning',
    'bg-info',
    'bg-success'
  );

  areaNota.classList.add(corNota);

  areaNota.innerHTML = nota.value;
}

/*
  --------------------------------------------------------------------------------------
  Função para coloração das notas
  --------------------------------------------------------------------------------------
*/
const obterCor = (nota) => {
  var coloracaoNotas = ['bg-danger', 'bg-danger', 'bg-danger', 'bg-warning', 'bg-warning', 'bg-info', 'bg-info', 'bg-success', 'bg-success', 'bg-success', 'bg-success'];

  return coloracaoNotas[nota];
}