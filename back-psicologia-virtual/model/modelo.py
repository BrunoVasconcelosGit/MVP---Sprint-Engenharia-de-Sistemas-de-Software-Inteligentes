import pickle
import json
import pandas as pd


class Model:

    def carrega_modelo(self, caminho: str):
        """ Carrega o modelo (pipeline) salvo em arquivo .pkl.

        Arguments:
            caminho: caminho do arquivo .pkl
        """
        with open(caminho, 'rb') as arquivo:
            return pickle.load(arquivo)

    def carrega_metadados(self, caminho: str):
        """ Carrega os metadados do modelo (colunas, limiar, medianas e versão do sklearn).

        Arguments:
            caminho: caminho do arquivo .json
        """
        with open(caminho, 'r') as arquivo:
            return json.load(arquivo)

    def preditor(self, modelo, metadados: dict, dados: dict):
        """ Realiza a predição para um único registro.

        Arguments:
            modelo: pipeline carregado do arquivo .pkl
            metadados: dicionário com colunas, limiar e medianas
            dados: dicionário com os 12 atributos informados pelo usuário

        Retorna a probabilidade da classe positiva e a classe prevista (0 ou 1).
        """
        entrada = pd.DataFrame([dados])

        # Preenche as colunas não informadas com a mediana do treino
        for coluna, valor in metadados["medianas"].items():
            entrada[coluna] = valor

        # Ordena as colunas exatamente como no treinamento
        X_entrada = entrada[metadados["colunas"]].values.astype(float)

        probabilidade = float(modelo.predict_proba(X_entrada)[0, 1])
        classe = int(probabilidade >= metadados["limiar"])

        return probabilidade, classe