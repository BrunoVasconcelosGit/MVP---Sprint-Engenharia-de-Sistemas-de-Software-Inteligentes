# API Psicologia Virtual

API do projeto **Psicologia Virtual**, ferramenta acadêmica de apoio à saúde mental, desenvolvida para dois MVPs da pós-graduação:

- **Desenvolvimento Full Stack Básico**: CRUD do *Diário de emoções*;
- **Engenharia de Sistemas de Software Inteligentes**: classificação de risco de depressão com Machine Learning (rota `/predicao`).

O modelo é treinado no notebook `MachineLearning/notebooks/DepressionModel.ipynb` (Random Forest, dataset público do OpenML).

> ⚠️ O modelo tem baixo poder preditivo e finalidade apenas acadêmica. **Não substitui a avaliação de um profissional de saúde.**

---
## Como executar

Na pasta `back-psicologia-virtual`, crie e ative um ambiente virtual:

```
python -m venv venv
.\venv\Scripts\activate
```

Instale as dependências:

```
pip install -r requirements.txt
```

Execute a API:

```
flask run --host 0.0.0.0 --port 5000
```

Abra [http://localhost:5000/](http://localhost:5000/) no navegador para acessar a documentação (Swagger).

---
## Testes

```
pytest -v
```

- `test_modelos.py`: verifica se o modelo atende ao desempenho mínimo no conjunto de teste (acurácia balanceada ≥ 0,50 e recall ≥ 0,25);
- `test_api.py`: verifica a rota de predição.