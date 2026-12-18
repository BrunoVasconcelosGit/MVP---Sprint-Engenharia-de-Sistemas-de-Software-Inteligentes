import pandas as pd


class Carregador:

    def carregar_dados(self, caminho: str):
        """ Carrega um arquivo CSV e retorna um DataFrame.

        Arguments:
            caminho: caminho do arquivo CSV a ser carregado
        """
        return pd.read_csv(caminho)