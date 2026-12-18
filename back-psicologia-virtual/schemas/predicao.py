from pydantic import BaseModel, Field


class PredicaoSchema(BaseModel):
    """ Define os dados que devem ser informados para realizar a predição.
        São os 12 atributos preenchidos pelo usuário no formulário.
    """
    sex: int = Field(1, ge=0, le=1, description="Sexo (1 = masculino, 0 = feminino)")
    Age: int = Field(30, gt=0, description="Idade")
    Married: int = Field(1, ge=0, le=1, description="Estado civil (1 = casado, 0 = solteiro)")
    Number_children: int = Field(1, ge=0, description="Número de filhos")
    education_level: int = Field(9, ge=0, description="Nível de escolaridade")
    total_members: int = Field(4, gt=0, description="Total de pessoas na família")
    gained_asset: float = Field(28912201, ge=0, description="Patrimônio adquirido")
    durable_asset: float = Field(22861940, ge=0, description="Bens duráveis")
    save_asset: float = Field(23399979, ge=0, description="Patrimônio poupado")
    living_expenses: float = Field(26692283, ge=0, description="Despesas de moradia")
    other_expenses: float = Field(28203066, ge=0, description="Outras despesas")
    incoming_salary: int = Field(1, ge=0, le=1, description="Recebe salário (1 = sim, 0 = não)")


class PredicaoViewSchema(BaseModel):
    """ Define como o resultado da predição será retornado.
    """
    probabilidade: float = 0.47
    classe: int = 0
    resultado: str = "Baixo risco"
    