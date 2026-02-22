/**
 * ESP32-S3 SoC Technical Reference Data
 * Accurate technical specifications with deep links to official ESP-IDF documentation.
 */

const DATA = {
    // --- MAIN CPU ---
    'main-cpu': {
        title: "Xtensa® 32-bit LX7 Microprocessor",
        summary: "ESP32-S3의 메인 연산 엔진으로, 고성능 처리를 위한 듀얼 코어 구조를 갖추고 있습니다.",
        details: [
            "아키텍처: Xtensa® Dual-core 32-bit LX7",
            "동작 주파수: 최대 240 MHz",
            "파이프라인: 7-stage pipeline",
            "AI 확장: 벡터 연산 명령어(Vector Instructions) 지원",
            "부동 소수점 연산: 하드웨어 FPU(Floating Point Unit) 내장"
        ],
        insight: "벡터 명령어 세트는 엣지 AI 연산(음성 인식, 이미지 처리 등)의 가속을 하드웨어 수준에서 지원하여 LX6 대비 월등한 효율을 제공합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/system/instruction_set.html"
    },
    'jtag': {
        title: "Joint Test Action Group (JTAG) Interface",
        summary: "칩 내부 상태를 감시하고 펌웨어 오류를 실시간으로 교정하기 위한 표준 인터페이스입니다.",
        details: ["USB-Serial/JTAG 컨트롤러 내장", "실시간 중단점(Breakpoint) 및 메모리 분석 지원"],
        insight: "S3는 USB 버스를 통해 직접 JTAG 디버깅을 수행할 수 있어 외부 변환기 없이도 강력한 GDB 환경을 구축할 수 있습니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/jtag-debugging/index.html"
    },
    'rom': {
        title: "Read-Only Memory (ROM)",
        summary: "공장에서 기록되어 수정이 불가능한 384 KB 용량의 고정 저장소입니다.",
        details: ["용량: 384 KB", "기능: 1단계 부트로더(First-stage Bootloader) 및 기본 라이브러리 저장"],
        insight: "시스템 리셋 시 가장 먼저 실행되는 코드가 보관되어 있으며, 보안 부팅(Secure Boot)의 근원적 신뢰 지점 역할을 수행합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/bootloader.html"
    },
    'cache': {
        title: "Memory Cache System",
        summary: "CPU와 외부 메모리(Flash/PSRAM) 간의 속도 차이를 보정하는 고속 버퍼 시스템입니다.",
        details: [
            "Instruction Cache (I-Cache): 32 KB",
            "Data Cache (D-Cache): 32 KB 또는 64 KB (가변 설정)",
            "매핑: 4-way Set-associative"
        ],
        insight: "캐시 적중률(Hit rate)은 전체 시스템의 실질적인 실행 속도에 결정적인 영향을 미치므로 효율적인 메모리 배치가 중요합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/flash_psram_cache.html"
    },
    'sram': {
        title: "Static Random-Access Memory (SRAM)",
        summary: "CPU가 연산 중에 변수와 데이터를 실시간으로 읽고 쓰는 512 KB 용량의 고속 메모리입니다.",
        details: ["총 용량: 512 KB (내부)", "구성: SRAM 0 (128KB), SRAM 1/2 (384KB)"],
        insight: "네트워크 스택과 고해상도 디스플레이 오프스크린 버퍼를 동시에 담기 위한 넉넉한 공간을 제공합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/memory-types.html"
    },

    // --- PERIPHERALS ---
    'gpio': {
        title: "General Purpose Input/Output (GPIO)",
        summary: "외부 소자와의 디지털 연결을 위한 45개의 다목적 핀입니다.",
        details: ["가용 핀 수: 45개", "특징: IO Matrix를 통한 디지털 기능 매핑 유연성"],
        insight: "핀 하나에 여러 기능을 소프트웨어적으로 할당할 수 있어 PCB 레이아웃 설계의 제약을 크게 줄여줍니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/gpio.html"
    },
    'i2c': {
        title: "Inter-Integrated Circuit (I2C)",
        summary: "SDA(Serial Data Line)와 SCL(Serial Clock Line) 두 개의 선으로 다수의 센서를 관리하는 저속 동기식 통신 규격입니다.",
        details: ["포트: 2개 (I2C0, I2C1)", "속도: 최대 1 Mbps (Fast-mode Plus)", "주소: 7-bit/10-bit 슬레이브 주소 체계 지원"],
        insight: "단 2핀(SDA, SCL)으로 온습도 센서, 조도 센서, 소형 OLED 등을 한꺼번에 줄줄이 엮어 제어할 수 있는 효율적인 방식입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/i2c.html"
    },
    'spi': {
        title: "Serial Peripheral Interface (SPI)",
        summary: "고속 전송이 필요한 대용량 메모리 또는 디스플레이용 마스터/슬레이브 통신입니다.",
        details: ["컨트롤러: 4개 (SPI0~SPI3)", "SPI2/SPI3: 범용 고속 전송 (최대 80 MHz)", "특징: DMA 연동 지원"],
        insight: "VFD 모듈이나 컬러 LCD처럼 데이터 양이 많은 장치를 실시간으로 업데이트할 때 필수적인 고속 버스입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/spi_master.html"
    },
    'i2s': {
        title: "Inter-IC Sound (I2S)",
        summary: "디지털 오디오 데이터의 정확한 전송을 위한 입출력 인터페이스입니다.",
        details: ["포트: 2개", "지원: PCM, PDM, TDM 규격", "기능: 고속 병렬 데이터 수집 및 송출 가능"],
        insight: "오디오 마이크/스피커 연결 외에도 카메라 데이터를 읽거나 LCD로 그래픽을 쏠 때도 활용되는 강력한 엔진입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/i2s.html"
    },
    'lcd': {
        title: "Liquid Crystal Display (LCD) Interface",
        summary: "고사양 컬러 LCD 패널 구동을 위한 전용 하드웨어 인터페이스입니다.",
        details: ["방식: 8/16-bit Parallel, RGB 인터페이스", "속도: 최대 40 MHz 클럭"],
        insight: "S3에서 강화된 이 인터페이스는 CPU 부하를 획기적으로 낮추면서 스마트 기기 수준의 부드러운 UI 출력을 지원합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/lcd.html"
    },
    'camera': {
        title: "Camera Peripheral Interface",
        summary: "DVP(Digital Video Port) 규격의 카메라 모듈로부터 이미지를 수집하는 전용 포트입니다.",
        details: ["입력 폭: 8/16-bit Parallel", "호환 센서: OV2640, OV3660, OV5640 등"],
        insight: "AI 안면 인식이나 영상 스트리밍 프로젝트의 핵심 통로로, 수집된 데이터는 DMA를 통해 바로 SRAM으로 전송됩니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/lcd.html#lcd-camera-interface"
    },

    // --- RTC & POWER ---
    // --- WIRELESS ---
    'wifi-mac': {
        title: "Wi-Fi Media Access Control (MAC) Layer",
        summary: "IEEE 802.11 표준에서 무선 채널 접근과 패킷 전송 흐름을 직접 제어하는 하드웨어 계층입니다.",
        details: [
            "표준: IEEE 802.11 b/g/n(Wi-Fi 4), 2.4 GHz 대역",
            "채널 폭: 20 MHz (HT20) 및 40 MHz (HT40) 지원",
            "부가 기능: A-MPDU, A-MSDU 프레임 집합 전송 지원",
            "보안: WPA / WPA2 / WPA3 암호화 프로토콜 지원"
        ],
        insight: "MAC 계층은 여러 기기가 동일한 무선 채널을 충돌 없이 공유할 수 있도록 전송 순서와 경쟁(CSMA/CA)을 조율하는 핵심 교통 정리자입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/wifi-driver/wifi-mac-protocols.html#wi-fi-mac-protocols"
    },
    'wifi-baseband': {
        title: "Wi-Fi Baseband Processor",
        summary: "디지털 데이터를 실제 무선 신호(RF)로 변환하거나 수신된 신호를 복조하는 물리 계층(PHY) 엔진입니다.",
        details: [
            "변조 방식: BPSK, QPSK, 16-QAM, 64-QAM",
            "최대 전송 속도: 150 Mbps (HT40 MCS7)",
            "수신 감도: 최대 -98 dBm (1 Mbps 기준)"
        ],
        insight: "Baseband는 MAC에서 전달받은 디지털 프레임을 안테나로 내보내기 위한 아날로그-디지털 간의 가교 역할을 담당합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/wifi.html"
    },
    'bt-link': {
        title: "Bluetooth Link Controller",
        summary: "블루투스 연결의 물리적 링크 수립 및 유지를 담당하는 하드웨어 컨트롤러입니다.",
        details: [
            "규격: Bluetooth 5 (LE: Low Energy)",
            "기능: 광고(Advertising), 스캔(Scan), 연결 파라미터 재협상",
            "Long Range(Coded PHY): 최대 4배 통신 거리 확장"
        ],
        insight: "Bluetooth 5의 Long Range 기능을 통해 저전력을 유지하면서도 기존 BLE 대비 최대 4배 먼 거리의 기기와 통신할 수 있습니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/bluetooth/index.html"
    },
    'bt-baseband': {
        title: "Bluetooth Baseband Processor",
        summary: "BLE(Bluetooth Low Energy) 패킷을 실제 2.4 GHz 무선 신호로 변환하여 송수신하는 물리 계층입니다.",
        details: [
            "PHY 모드: 1 Mbps, 2 Mbps, Long Range(Coded, 125/500 kbps)",
            "채널: 40개 RF 채널 (2.402 ~ 2.480 GHz)",
            "동시성: Wi-Fi와 주파수 공존(Coexistence) 메커니즘 적용"
        ],
        insight: "단일 안테나로 Wi-Fi와 BLE가 동시에 동작할 수 있도록 타임 슬롯 기반의 공존 알고리즘이 하드웨어에 내장되어 있습니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/bluetooth/index.html"
    },

    // --- RTC & POWER ---
    'pmu': {
        title: "Power Management Unit (PMU)",
        summary: "칩 전체의 전력 도메인과 상태 천이를 하드웨어 FSM(단순 상태 머신) 기반으로 관리하는 핵심 컨트롤러입니다.",
        details: [
            "기능: HP(High Power) 및 LP(Low Power) 도메인 전원 조율",
            "슬립 모드: Active, Modem-sleep, Light-sleep, Deep-sleep 제어",
            "동작: 전압 레귤레이터 및 클럭 게이팅 최적화"
        ],
        insight: "단순한 온/오프 스위치가 아니라, 시스템 요구 사양에 맞춰 실시간으로 전력 소비를 미세하게 조절하는 지능형 관리 유닛입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/system/sleep_modes.html"
    },

    'ulp': {
        title: "Ultra-Low-Power (ULP) Co-processor",
        summary: "메인 시스템이 잠든 사이에도 독자적으로 동작하여 센서를 감시하는 초저전력 보조 코어입니다.",
        details: ["아키텍처: RISC-V 32-bit", "전력 소모: 수 µA 범위", "접근: RTC 주변 장치 및 메모리 직접 접근"],
        insight: "배터리 수명을 극대화하기 위해 기기를 깨우지 않고도 임계치 도달 여부만 체크하는 저전력 설계의 핵심입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/system/ulp.html"
    },
    'rtc-memory': {
        title: "Real-Time Clock (RTC) Memory",
        summary: "전원 차단 없이 저전력 상태를 유지하도록 특수하게 설계된 16 KB 저장 공간입니다.",
        details: ["용량: 16 KB (Fast 8KB + Slow 8KB)", "특징: Deep-sleep 상태에서도 데이터 보존 가능"],
        insight: "잠들기 전의 연산 결과나 부팅 횟수 등을 기록해 다음 시스템 부팅 시 복구하기 위한 블랙박스 공간입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/deep-sleep.html"
    },

    // --- SECURITY ---
    'sha': {
        title: "Secure Hash Algorithm (SHA) Accelerator",
        summary: "데이터의 무결성 검증을 위한 해시 함수 연산을 하드웨어적으로 빠르게 처리합니다.",
        details: ["지원 규격: SHA-1, SHA-224, SHA-256, SHA-384, SHA-512", "가속: 하드웨어 전용 가속기 내장"],
        insight: "메시지나 소스 코드가 변조되지 않았음을 확인하는 '디지털 지문' 생성 시 CPU 사용량을 줄여줍니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/protocols/mbedtls.html"
    },
    'rsa': {
        title: "Rivest-Shamir-Adleman (RSA) Accelerator",
        summary: "공개키 암호화 방식인 RSA 연산을 하드웨어적으로 가속하여 보안 통신 속도를 높입니다.",
        details: ["최대 비트수: 최대 4096-bit 지원", "용도: 디지털 서명 및 보안 키 교환"],
        insight: "웹 접속(TLS/SSL) 시 복잡한 큰 수의 연산을 하드웨어가 대신 수행하여 빠른 속도로 보안 연결을 완료합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/protocols/mbedtls.html"
    },
    'aes': {
        title: "Advanced Encryption Standard (AES) Accelerator",
        summary: "대칭키 암호화 표준인 AES를 실시간으로 처리하여 데이터를 안전하게 보호합니다.",
        details: ["규격: AES-128, AES-192, AES-256 지원", "모드: ECB, CBC, OFB, CTR 등 다양한 하드웨어 모드"],
        insight: "무선 통신 시 데이터를 가로채더라도 내용을 알 수 없게 암호화하는 금고 역할을 하드웨어 성능으로 보장합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/aes.html"
    },
    'hmac': {
        title: "Hash-based Message Authentication Code (HMAC)",
        summary: "비밀 키와 해시를 결합하여 데이터의 무결성과 송신자 인증을 동시에 제공합니다.",
        details: ["기능: 하드웨어 기반 보안 인증 엔진", "보호: 내부 보안 키 유출 방지 하드웨어 로직"],
        insight: "기기 인증(Device Authentication) 시 물리적 해킹으로부터 비밀 키를 안전하게 보호하면서 인증 프로세스를 수행합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/hmac.html"
    },
    'digital-sign': {
        title: "Digital Signature Assistance",
        summary: "하드웨어가 사전에 안전하게 저장된 개인키를 사용하여 메시지에 디지털 서명을 생성합니다.",
        details: ["기능: RSA 서명 가중 연산 지원", "보안: CPU에서 개인키를 직접 읽을 수 없는 하이재킹 방지 설계"],
        insight: "클라이언트 인증서 기반 보안 통신에서 개인키 누출 없이 안전하게 서명 작업을 처리합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/peripherals/ds.html"
    },
    'secure-boot': {
        title: "Hardware Secure Boot",
        summary: "승인되지 않은 소프트웨어가 실행되는 것을 원천 봉쇄하는 보안 부팅 하드웨어 체인입니다.",
        details: ["방식: RSA-PSS 기반 디지털 서명 검증", "목적: 변조된 펌웨어 실행 방지"],
        insight: "기기가 시작될 때 모든 펌웨어 덩어리를 검사하여 신뢰할 수 있는 소스인지 최종 확정 후 부팅을 허가합니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/security/secure-boot-v2.html"
    },
    'flash-enc': {
        title: "Transparent Flash Encryption",
        summary: "외부 플래시 메모리에 저장되는 데이터를 실시간으로 암호화하여 물리적 복제를 방지합니다.",
        details: ["알고리즘: AES-XTS-128/256", "성능: 하드웨어 실시간 암복호화 지원"],
        insight: "기기 외부의 칩을 떼어내어 분석하더라도 데이터를 읽을 수 없게 만드는 코드 보호의 최종 방어선입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/security/flash-encryption.html"
    },
    'rng': {
        title: "True Random Number Generator (RNG)",
        summary: "물리적 노이즈를 기반으로 예측 불가능한 진정한 난수를 생성합니다.",
        details: ["기능: 보안 키 생성을 위한 고품질 난수 소스 제공"],
        insight: "보안 시스템의 예측 불가능성을 보장하여 해킹 시도를 무력화하는 보안의 초석입니다.",
        link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-reference/system/random.html"
    }
};

const modal = document.getElementById('modal');
const modalContent = document.getElementById('modal-content');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalLink = document.getElementById('modal-link');
const closeBtn = document.getElementById('close-modal');

document.querySelectorAll('.soc-block').forEach(el => {
    el.addEventListener('click', () => {
        const id = el.getAttribute('data-id');
        const data = DATA[id] || {
            title: el.innerText + " 기술 사양",
            summary: `${el.innerText} 모듈의 하드웨어 특성 및 데이터 시트 레퍼런스입니다.`,
            details: ["공식 Technical Reference Manual을 통한 동작 검증 권장", "전압: 3.3V Logic 호환"],
            insight: "해당 주변장치는 ESP-IDF 공식 Documentation의 기술 문서를 참고하여 소프트웨어 인터페이스를 구성하시기 바랍니다.",
            link: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/"
        };

        modalTitle.innerText = data.title;
        modalBody.innerHTML = `
            <div>
                <h4 class="text-slate-900 dark:text-white font-bold text-xs uppercase tracking-widest mb-2">Overview</h4>
                <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">${data.summary}</p>
            </div>
            
            <div class="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-5 rounded-xl">
                <h4 class="text-slate-900 dark:text-white font-bold text-xs uppercase tracking-widest mb-3">Technical Specs</h4>
                <ul class="space-y-2">
                    ${data.details.map(detail => `
                        <li class="flex items-start gap-3 text-xs md:text-sm text-slate-700 dark:text-slate-300">
                            <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 shrink-0"></span>
                            <span>${detail}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>

            <div>
                <h4 class="text-slate-900 dark:text-white font-bold text-xs uppercase tracking-widest mb-2">Technical Insight</h4>
                <div class="text-sm p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-800 rounded-lg text-blue-900 dark:text-blue-300 leading-relaxed italic">
                    "${data.insight}"
                </div>
            </div>
        `;
        modalLink.href = data.link;

        modal.classList.remove('hidden');
        setTimeout(() => {
            modalContent.classList.remove('scale-95', 'opacity-0');
            modalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
    });
});

const closeModal = () => {
    modalContent.classList.add('scale-95', 'opacity-0');
    modalContent.classList.remove('scale-100', 'opacity-100');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
};

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
