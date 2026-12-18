from app import app

# Para executar: pytest -v test_api.py

# Cliente de teste do Flask (simula requisições sem subir o servidor)
cliente = app.test_client()

# Perfil com baixo risco
dados_baixo_risco = {
    'sex': 1, 'Age': 20, 'Married': 1, 'Number_children': 0,
    'education_level': 10, 'total_members': 1,
    'gained_asset': 28912201, 'durable_asset': 22861940, 'save_asset': 23399979,
    'living_expenses': 26692283, 'other_expenses': 28203066, 'incoming_salary': 1
}

# Perfil com alto risco (idoso, baixa escolaridade, sem cônjuge e sem salário)
dados_alto_risco = {
    'sex': 1, 'Age': 80, 'Married': 0, 'Number_children': 0,
    'education_level': 1, 'total_members': 2,
    'gained_asset': 28912201, 'durable_asset': 43721962, 'save_asset': 23399979,
    'living_expenses': 18684598, 'other_expenses': 45884033, 'incoming_salary': 0
}


def test_predicao_baixo_risco():
    resposta = cliente.post('/predicao', data=dados_baixo_risco)
    corpo = resposta.get_json()

    assert resposta.status_code == 200
    assert corpo['classe'] == 0
    assert corpo['resultado'] == "Baixo risco"
    assert 0 <= corpo['probabilidade'] <= 1


def test_predicao_alto_risco():
    resposta = cliente.post('/predicao', data=dados_alto_risco)
    corpo = resposta.get_json()

    assert resposta.status_code == 200
    assert corpo['classe'] == 1
    assert corpo['resultado'] == "Alto risco"


def test_predicao_dado_invalido():
    # sex só aceita 0 ou 1: a validação do schema deve recusar
    dados_invalidos = {**dados_baixo_risco, 'sex': 5}
    resposta = cliente.post('/predicao', data=dados_invalidos)

    assert resposta.status_code == 422