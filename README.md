# Easy Cut — downloads

Instaladores oficiais do **Easy Cut**, editor de vídeo simples para slideshows de fotos com trilha sonora.

🌐 Site: **[alvaromooold.github.io/easy-cut-releases](https://alvaromooold.github.io/easy-cut-releases/)** · Versão online: **[/app](https://alvaromooold.github.io/easy-cut-releases/app/)**

👉 Baixe a versão mais recente em **[Releases](../../releases/latest)**:

| Sistema | Arquivo |
|---|---|
| Mac com Apple Silicon (M1, M2, M3…) | `EasyCut-x.y.z-mac-arm64.dmg` |
| Mac com Intel | `EasyCut-x.y.z-mac-x64.dmg` |
| Windows 10/11 | `EasyCut-Setup-x.y.z.exe` |

### Primeira abertura no Mac
O app é gratuito e ainda não tem a assinatura paga da Apple, então o macOS pede uma confirmação na primeira vez:

1. Abra o `.dmg` e arraste o **Easy Cut** para **Aplicativos**.
2. Abra o Easy Cut. Vai aparecer um aviso dizendo que a Apple não conseguiu verificar o app: clique em **Concluído** (não em "Mover para o Lixo").
3. Abra **Ajustes do Sistema → Privacidade e Segurança**, role até **Segurança** e clique em **Abrir Mesmo Assim** ao lado de "Easy Cut". Confirme com sua senha ou Touch ID.
4. Pronto: das próximas vezes ele abre normalmente.

Alternativa pelo Terminal (faz o mesmo que os passos 2 e 3):
```
xattr -dr com.apple.quarantine "/Applications/Easy Cut.app"
```

> Se você baixou a versão 0.2.0 e o Mac disse que o app estava "danificado", baixe a 0.2.1 ou mais nova — o problema foi corrigido.

### Primeira abertura no Windows
Se aparecer "O Windows protegeu o computador", clique em **Mais informações → Executar assim mesmo**.

---
Este repositório também guarda o `feed.json`, de onde o app lê os avisos e novidades.
