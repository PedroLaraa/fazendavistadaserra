# Plano de resposta a incidentes de segurança e vazamento de dados (LGPD-11)

O site não coleta dados pessoais por formulário e não tem banco de dados. Os riscos
reais são: invasão da conta da hospedagem ou do domínio, alteração do site (por
exemplo, trocar o número de WhatsApp por outro) e vazamento dos registros de acesso
guardados pela hospedagem.

## Responsáveis

| Papel | Quem | Contato |
|---|---|---|
| Responsável pelo tratamento (controlador) | Fazenda Vista da Serra | a definir |
| Contato técnico do site | Desenvolvedor contratado | a definir |
| Contato de privacidade (LGPD-10) | a definir pela fazenda | a definir |

## O que fazer, na ordem

1. **Conter (primeiras horas).** Trocar as senhas da hospedagem, do registro do domínio
   (Registro.br) e do e-mail ligado a elas, com verificação em dois fatores. Se o site
   foi alterado, publicar de novo a última versão correta a partir do repositório git.
2. **Investigar.** Baixar os registros de acesso da hospedagem e do painel do domínio,
   anotar data e hora em que o problema começou, o que foi alterado e quem teve acesso.
3. **Avaliar.** Houve acesso a dados pessoais (registros com IP, conversas de
   WhatsApp)? O incidente pode causar risco ou dano relevante aos titulares?
4. **Comunicar, se o incidente for relevante.** Avisar a ANPD e os titulares afetados em
   até 3 dias úteis a partir da ciência (Resolução CD/ANPD nº 15/2024), pelo formulário
   no site da ANPD (gov.br/anpd).
5. **Registrar.** Guardar este registro por pelo menos 5 anos, mesmo que o incidente não
   tenha sido comunicado.

## Modelo de comunicado aos titulares

> Assunto: Aviso sobre incidente de segurança no site da Fazenda Vista da Serra
>
> Em [data], identificamos [o que aconteceu, em uma frase]. Os dados envolvidos foram
> [quais]. Já tomamos estas medidas: [medidas]. Recomendamos que você [ação, se houver].
> Para dúvidas, fale com [contato de privacidade].

## Registro de incidentes

| Data da ciência | O que aconteceu | Dados afetados | Medidas | Comunicado à ANPD? |
|---|---|---|---|---|
| | | | | |
