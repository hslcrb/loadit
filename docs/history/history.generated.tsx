// Generated from history.md. Do not edit.
/** @jsx h */
import { h } from './jsx';
export const history = [
  {
    "id": "E01",
    "locales": {
      "ko": {
        "title": "출발점과 사용자 문제",
        "body": "2026-11-21의 초기 README에서 출발하여 같은 날 다운로드, 텍스트 저장, 다중 페이지 보관을 결합한 Chrome 확장으로 발전했다. 네트워크 기록·재생은 후속 실험이며 완전한 웹 복제라고 주장할 수 없다."
      },
      "en": {
        "title": "Starting point and user problem",
        "body": "On 2026-11-21 an initial README grew into a Chrome extension combining downloads, text saving and multi-page archiving. Network recording and replay were subsequent experiments, not evidence of complete website replication."
      },
      "ja": {
        "title": "出発点と利用者の課題",
        "body": "2026-11-21 の初期 README から、ダウンロード、テキスト保存、複数ページの保管をまとめる Chrome 拡張へ発展した。ネットワーク記録と再生は後続の実験であり、ウェブサイト全体の完全な複製を証明するものではない。"
      }
    }
  },
  {
    "id": "E02",
    "locales": {
      "ko": {
        "title": "기능을 나누는 설계",
        "body": "60ee970에서 제품의 기본 흐름이 등장했다. manifest.json은 MV3를 선언하고 popup.html과 background.js를 분리한다. 일반 다운로드·텍스트 저장은 GitHub 계정과 독립적이다. GitHub 저장은 별도 사용자 입력과 파일 생성 동작을 요구한다."
      },
      "en": {
        "title": "Separating workflows",
        "body": "The core product flows appeared in 60ee970. manifest.json declares MV3 and separates popup.html from background.js. Downloads and local text saving are independent of a GitHub account. GitHub saving requires separate user input and a file-creation action."
      },
      "ja": {
        "title": "作業フローの分離",
        "body": "60ee970 で製品の基本フローが登場した。manifest.json は MV3 を宣言し、popup.html と background.js を分離する。通常のダウンロードとローカルのテキスト保存は GitHub アカウントから独立している。GitHub 保存には別途利用者の入力とファイル作成操作が必要となる。"
      }
    }
  },
  {
    "id": "E03",
    "locales": {
      "ko": {
        "title": "비용과 부분 실패",
        "body": "300aa0d는 archive.js를 변경하여 이미지 수집의 병렬화와 용량 상한을 도입했다고 기록한다. 현재 소스에도 리소스 크기 및 전체 크기 제한과 오류 기록이 보인다. 보관 실패와 부분 보관을 구별하는 것이 중요하며 처리 속도 개선 수치는 미측정이다."
      },
      "en": {
        "title": "Cost and partial failure",
        "body": "300aa0d records changes to archive.js introducing parallel image collection and a size budget. Current source also shows resource and aggregate size limits and error recording. Distinguishing failure from partial preservation matters; speed improvement has not been measured."
      },
      "ja": {
        "title": "コストと部分的な失敗",
        "body": "300aa0d は archive.js に画像収集の並列化と容量上限を導入したと記録している。現行ソースにもリソースと全体の容量制限、エラー記録が見られる。失敗と部分保存の区別が重要であり、速度向上の数値は未測定である。"
      }
    }
  },
  {
    "id": "E04",
    "locales": {
      "ko": {
        "title": "권한과 보호 경계",
        "body": "7042099에서 기록·재생 실험과 GitHub 폴더 탐색이 추가되었다. 현행 manifest에는 debugger 등 민감 권한과 선택적 HTTP(S) 사이트 권한이 있다. 사이트 권한 요청, 저장 대상의 명시적 선택, 민감 자료 제외는 중요한 경계다. 재생은 README에서 기본 비활성화라고 설명하며 안전성과 동의의 종단간 검증은 남아 있다. 본 개발기는 해당 기능을 확장하지 않는다."
      },
      "en": {
        "title": "Permissions and protection boundaries",
        "body": "7042099 added recording/replay experiments and GitHub folder browsing. The current manifest declares sensitive permissions including debugger and optional HTTP(S) site access. Site permission requests, explicit destination choice and exclusion of sensitive material are important boundaries. README describes replay as disabled by default; end-to-end safety and consent verification remain open. This journal does not expand those features."
      },
      "ja": {
        "title": "権限と保護境界",
        "body": "7042099 で記録・再生の実験と GitHub フォルダー参照が追加された。現行 manifest は debugger などの機微な権限と任意の HTTP(S) サイト権限を宣言する。サイト権限の要求、保存先の明示的な選択、機微な情報の除外が重要な境界となる。README では再生は既定で無効とされ、安全性と同意のエンドツーエンド検証は残っている。本開発記はそれらの機能を拡張しない。"
      }
    }
  },
  {
    "id": "E05",
    "locales": {
      "ko": {
        "title": "시각 언어와 검증의 정직성",
        "body": "popup.css의 어두운 남색 배경, 밝은 전경, 파란 강조색, 둥근 그룹과 상태 영역을 문서에 재사용했다. b532bc1은 README·기존 한국어 개발기와 popup.html을 변경했다. 원본에는 이미지나 서체 바이너리가 없으며 실제 확장 설치, 시각 접근성, 전체 이력 의미 검토 및 성능은 별도 검증이 필요하다."
      },
      "en": {
        "title": "Visual language and honest validation",
        "body": "The journal reuses the dark navy background, light foreground, blue accent, rounded groups and status areas from popup.css. b532bc1 changed README, the existing Korean development log and popup.html. No image or font binaries occur in the pinned tree; actual extension installation, visual accessibility, exhaustive semantic history review and performance need separate verification."
      },
      "ja": {
        "title": "視覚言語と検証の誠実さ",
        "body": "popup.css の濃紺背景、明るい前景、青い強調色、角の丸いグループと状態領域を開発記に再利用した。b532bc1 は README、既存の韓国語開発記、popup.html を変更した。固定ツリーに画像やフォントのバイナリはなく、実際の拡張の導入、視覚的アクセシビリティ、全履歴の意味検証と性能は別途検証が必要である。"
      }
    }
  }
] as const;
export function History({lang}: {lang: 'ko'|'en'|'ja'}) { return <section lang={lang}>{history.map(row => <article><h2>{row.id} · {row.locales[lang].title}</h2><p>{row.locales[lang].body}</p></article>)}</section>; }
