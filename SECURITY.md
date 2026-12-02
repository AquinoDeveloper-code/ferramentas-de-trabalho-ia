# Segurança

Não publique tokens, senhas ou chaves em issues, commits ou conversas. Revogue credenciais expostas e configure novas credenciais pelos mecanismos seguros do seu ambiente.

Os painéis locais não fazem chamadas de rede por padrão. Ao introduzir um provedor, mantenha o segredo no backend ou ambiente, nunca em JavaScript distribuído ao navegador.

Saves importados são dados não confiáveis. O laboratório valida formato e limites, mas uma integração com servidor deve validar novamente permissões, autoria e regras de jogo. Não execute scripts recebidos de origem desconhecida como se fossem saves.
