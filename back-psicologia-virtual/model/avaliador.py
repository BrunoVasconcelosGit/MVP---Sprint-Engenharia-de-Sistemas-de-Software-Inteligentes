from sklearn.metrics import balanced_accuracy_score, recall_score


class Avaliador:

    def avaliar(self, modelo, X, y, limiar: float):
        """ Avalia o modelo aplicando o limiar de decisão escolhido no notebook.

        Arguments:
            modelo: pipeline carregado do arquivo .pkl
            X: atributos de entrada
            y: classes reais
            limiar: limiar de decisão para a classe positiva (depressão)

        Retorna a acurácia balanceada e o recall da classe positiva.
        """
        proba = modelo.predict_proba(X)[:, 1]
        predicoes = (proba >= limiar).astype(int)

        acuracia_balanceada = balanced_accuracy_score(y, predicoes)
        recall = recall_score(y, predicoes)

        return acuracia_balanceada, recall