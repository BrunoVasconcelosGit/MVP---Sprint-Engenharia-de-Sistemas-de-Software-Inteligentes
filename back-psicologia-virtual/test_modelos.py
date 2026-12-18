from model import Carregador, Model, Avaliador

# Para executar: pytest -v test_modelos.py

# Instanciação das Classes
carregador = Carregador()
modelo = Model()
avaliador = Avaliador()

# Parâmetros
base = "./MachineLearning"
caminho_modelo = f"{base}/models/rf_depression_pipeline.pkl"
caminho_metadados = f"{base}/models/rf_depression_metadata.json"
caminho_X_test = f"{base}/data/X_test_depression.csv"
caminho_y_test = f"{base}/data/y_test_depression.csv"

# Carga dos metadados (colunas e limiar definidos no notebook)
metadados = modelo.carrega_metadados(caminho_metadados)
colunas = metadados["colunas"]
limiar = metadados["limiar"]

# Carga dos dados de teste
X = carregador.carregar_dados(caminho_X_test)[colunas].values
y = carregador.carregar_dados(caminho_y_test)["depressed"].values


# Método para testar o pipeline Random Forest a partir do arquivo correspondente
# O nome do método a ser testado necessita começar com "test_"
def test_modelo_rf():
    # Importando o pipeline de Random Forest
    modelo_rf = modelo.carrega_modelo(caminho_modelo)

    # Obtendo as métricas do Random Forest
    acuracia_balanceada, recall = avaliador.avaliar(modelo_rf, X, y, limiar)

    # Testando as métricas do Random Forest
    # Requisitos mínimos: desempenho acima do acaso (0.50) e
    # identificação de pelo menos 25% dos casos reais de depressão
    assert acuracia_balanceada >= 0.50
    assert recall >= 0.25