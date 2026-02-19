# 🛡️ Validação de Formulário com TypeScript

Este projeto consiste em um sistema de validação de formulário desenvolvido com **TypeScript** e manipulação nativa do DOM. O objetivo principal é garantir a integridade dos dados inseridos pelo usuário, aplicando regras de negócio específicas antes de permitir o envio (*submit*).

## ✨ Funcionalidades

O script realiza verificações precisas em tempo real para garantir uma melhor experiência do usuário (UX):

* **Nome:** Verifica se o campo foi preenchido, utilizando `.trim()` para desconsiderar espaços vazios.
* **E-mail:** Validação de formato via **Expressão Regular (Regex)**.
* **Senha:** Exige um comprimento mínimo de 6 caracteres para garantir segurança básica.
* **Confirmação de Senha:** Validação cruzada para garantir que o segundo campo seja idêntico ao primeiro.
* **Feedback Visual:** Gerenciamento dinâmico de classes de erro e exibição de mensagens de alerta em elementos `<span>` dedicados.

## 🛠️ Tecnologias e Conceitos

* **TypeScript:** Tipagem estática para garantir segurança e previsibilidade na manipulação de elementos do HTML.
* **Regex:** Implementação de padrão rigoroso para validação de e-mails:
    $$/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/$$
* **Manipulação de Eventos:** Uso de `preventDefault()` para controlar o fluxo de submissão e evitar o recarregamento indesejado da página.
* **Clean Code:** Estruturado com funções auxiliares como `setError` e `removeError`, mantendo o código dentro do princípio **DRY** (*Don't Repeat Yourself*).

---
