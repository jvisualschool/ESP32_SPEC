# ESP32-S3 Interactive Technical Reference

> ESP32-S3 SoC의 내부 구조를 스스로 탐색하기 위한 인터랙티브 기술 레퍼런스입니다.

---

## Screenshot

![전체 화면 — 라이트 모드](screenshot/screenshot2.png)

![모달 팝업 — 다크 모드](screenshot/screenshot1.png)

## 제작 의도

이 페이지는 **강의 자료가 아닙니다.**

ESP32-S3를 처음 접했을 때 가장 불편한 점은, 데이터 시트와 공식 문서가 방대하여 어디서부터 시작해야 할지 막막하다는 것입니다. 검색을 해도 CPU, 메모리, 주변 장치, 보안 엔진이 각각 흩어진 문서에 기술되어 있고, 약어(SPI, I2C, UART, SHA, AES 등)에 대한 설명 없이 이미 알고 있다는 전제로 작성된 글이 대부분입니다.

이 도구는 그 불편함을 해소하기 위해 만들었습니다.

**SoC 구성도를 직접 클릭하며, 궁금한 블록의 정확한 사양과 공식 문서로 바로 연결되는 환경**을 제공합니다. 누군가 설명해주기를 기다리는 것이 아니라, 스스로 구조를 파악하고 필요한 정보를 찾아가는 방식으로 학습할 수 있도록 설계했습니다.

---

## 주요 특징

- **모든 약어 풀이**: SDA(Serial Data Line), SCL(Serial Clock Line), JTAG(Joint Test Action Group) 등 구성도에 등장하는 모든 약어에 대해 정식 명칭과 역할을 명시합니다.
- **실측 기술 사양**: 캐시 크기(I-Cache 32KB, D-Cache 32~64KB), ROM(384KB), SRAM(512KB), RTC Memory(16KB) 등 데이터 시트 기반의 실제 수치를 제공합니다.
- **검증된 딥링크**: 각 블록의 "Technical Documentation" 버튼은 Espressif 공식 ESP-IDF 문서의 해당 섹션으로 직접 연결됩니다.
- **핀맵 즉시 참조**: ESP32-S3 DevKitC-1 핀 배치도를 CPU 블록 옆에 배치하여, 실제 하드웨어 연결 시 바로 확인할 수 있습니다.
- **다크/라이트 모드**: 장시간 학습 환경에 맞춰 화면 밝기 모드를 선택할 수 있습니다.

---

## 다루는 구성 요소

| 분류 | 포함 항목 |
|---|---|
| **프로세서** | Xtensa LX7 Dual-core CPU, Cache, ROM, SRAM |
| **디버깅** | JTAG (USB 내장 디버거) |
| **주변 장치** | GPIO, I2C, SPI, I2S, UART, USB-OTG, ADC, LED PWM, RMT, Pulse Counter, LCD, Camera |
| **무선** | Wi-Fi MAC, Wi-Fi Baseband, Bluetooth Link Controller, BT Baseband |
| **저전력** | PMU, ULP Co-processor, RTC Memory |
| **보안** | SHA, RSA, AES, HMAC, Digital Signature, Secure Boot, Flash Encryption |

---

## 사용 방법

1. `index.html`을 브라우저에서 엽니다. (별도 서버 불필요)
2. 관심 있는 블록을 클릭합니다.
3. 팝업에서 개요, 기술 사양, 기술적 통찰을 확인합니다.
4. "Technical Documentation" 버튼으로 공식 문서를 직접 읽습니다.

---

## 파일 구성

```
.
├── index.html        # 메인 인터랙티브 구성도
├── esp32s3_edu.js    # 구성 요소별 기술 데이터 및 모달 로직
├── esp32s3_edu.css   # 보조 스타일
└── README.md         # 이 문서
```

---

## 참고 자료

- [ESP32-S3 Datasheet](https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf) — Espressif Systems
- [ESP-IDF Programming Guide (ESP32-S3)](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/) — 공식 개발 가이드
- [ESP32-S3 Pin Reference](http://wiki.fluidnc.com/en/hardware/ESP32-S3_Pin_Reference) — FluidNC Wiki
