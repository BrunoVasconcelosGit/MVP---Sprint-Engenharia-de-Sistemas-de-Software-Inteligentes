/*
  --------------------------------------------------------------------------------------
  Lista dos campos do formulário (mesmos nomes dos atributos do modelo)
  --------------------------------------------------------------------------------------
*/
const camposPredicao = [
    'sex', 'Age', 'Married', 'Number_children', 'education_level', 'total_members',
    'gained_asset', 'durable_asset', 'save_asset',
    'living_expenses', 'other_expenses', 'incoming_salary'
];

/*
  --------------------------------------------------------------------------------------
  Função para realizar a predição via requisição POST
  --------------------------------------------------------------------------------------
*/
const realizarPredicao = () => {
    const formData = new FormData();

    // Valida e monta os dados a partir dos campos do formulário
    for (const campo of camposPredicao) {
        const valor = document.getElementById(campo).value;

        if (valor === '') {
            alert("Preencha todos os campos antes de realizar a análise.");
            return;
        }

        formData.append(campo, valor);
    }

    let url = 'http://127.0.0.1:5000/predicao';
    fetch(url, {
        method: 'post',
        body: formData
    })
        .then((response) => {
            if (response.status === 422) {
                alert("Há valores inválidos no formulário. Verifique os dados informados.");
                return null;
            }
            if (!response.ok) {
                alert("Não foi possível realizar a análise.");
                return null;
            }
            return response.json();
        })
        .then((data) => {
            if (data) {
                exibirResultado(data);
            }
        })
        .catch((error) => {
            alert("Erro de comunicação com a API.");
            console.error('Error:', error);
        });
}

/*
  --------------------------------------------------------------------------------------
  Função para exibir o resultado da predição na tela
  --------------------------------------------------------------------------------------
*/
const exibirResultado = (data) => {
    const areaResultado = document.getElementById('resultadoPredicao');

    const corAlerta = data.classe === 1 ? 'alert-danger' : 'alert-success';
    const percentual = (data.probabilidade * 100).toFixed(1);

    areaResultado.innerHTML = `
    <div class="row justify-content-center mt-4 mb-2">
      <section class="estilo-card col-sm-12 col-md-6">
        <div class="alert ${corAlerta} mb-3">
          <strong>${data.resultado}</strong> de predisposição à depressão
          (probabilidade estimada: ${percentual}%)
        </div>
        <small>
          Este resultado é gerado por um modelo acadêmico de aprendizado de máquina,
          com baixo poder preditivo, e não substitui a avaliação de um profissional de saúde.
        </small>
      </section>
    </div>
  `;

    areaResultado.scrollIntoView({ behavior: 'smooth' });
}