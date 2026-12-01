import { Download, Smartphone } from 'lucide-react'

import { Button } from '@/components/ui/button'

const DOWNLOAD_PAGE = 'https://edvandersonlisboa.github.io/securo-app-dist/'
const APK_URL =
  'https://github.com/edvandersonLisboa/securo-app-dist/releases/latest/download/securo-mobile.apk'

/**
 * Página "Baixar o app": aponta para o APK assinado do Securo Mobile e explica
 * como instalar no Android. O binário fica fora do painel (GitHub Releases).
 */
export default function DownloadAppPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-primary/10 p-3 text-primary">
          <Smartphone className="size-6" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">Baixar o app</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Leve o Securo para o celular: carrinho com leitor de código de barras, foto da nota com
            leitura automática do total e lançamento no cartão sem duplicar a fatura.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border p-4">
        <h2 className="text-sm font-semibold">Android (APK)</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Compatível com Android 8 ou superior. O app usa a mesma conta e o mesmo workspace deste
          painel.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild>
            <a href={APK_URL} rel="noopener noreferrer">
              <Download className="size-4" aria-hidden="true" />
              Baixar o APK
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={DOWNLOAD_PAGE} target="_blank" rel="noopener noreferrer">
              Página de download (QR code)
            </a>
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-border p-4">
        <h2 className="text-sm font-semibold">Como instalar</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Baixe o APK pelo botão acima (ou leia o QR code na página de download).</li>
          <li>O Android vai avisar que o arquivo vem de fora da loja: permita a instalação.</li>
          <li>Abra o arquivo <code className="rounded bg-muted px-1">securo-mobile.apk</code> e confirme.</li>
          <li>Entre com o mesmo e-mail e senha deste painel e escolha o workspace.</li>
        </ol>
      </div>

      <div className="rounded-xl border border-border p-4">
        <h2 className="text-sm font-semibold">O que tem no app</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Carrinho com leitor de código de barras e total em tempo real.</li>
          <li>OCR da nota fiscal para sugerir o valor total.</li>
          <li>Checkout escolhendo o cartão, com checagem de duplicidade na fatura.</li>
          <li>Fila offline: a compra sobe quando a internet volta.</li>
          <li>Biometria e bloqueio de captura de tela.</li>
        </ul>
      </div>
    </div>
  )
}
