export interface paths {
    "/api/v1/sellers/me/notification-settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 알림 설정 조회
         * @description 내 알림 설정을 돌려줍니다. 저장한 적이 없으면 기본값을 돌려줍니다.
         */
        get: operations["getNotificationSetting"];
        /**
         * 알림 설정 저장
         * @description 알림 설정 전체를 한꺼번에 바꿉니다. 입항, 통관 완료·반출, 합산과세 주의 알림을 끄면 그 상황의 알림을 만들지 않습니다. 채널, 방해 금지 시간, 체크리스트 마감은 저장만 하고 아직 쓰지 않습니다. 알림톡을 켜고 전화번호를 비우거나, 방해 금지 시작과 종료가 같으면 400을 돌려줍니다.
         */
        put: operations["updateNotificationSetting"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers/me/business": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 사업자 정보 수정
         * @description 상호, 사업자등록번호, 통신판매업 신고번호, 전자상거래업자부호를 한꺼번에 바꿉니다. 비우거나 뺀 항목은 지워집니다. 사업자등록번호는 형식만 확인하고 실제 등록 여부는 확인하지 않습니다.
         */
        put: operations["updateBusiness"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/orders/{orderId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 주문 상세 조회
         * @description 내 주문이 아니면 404를 돌려줍니다.
         */
        get: operations["getOrder"];
        /**
         * 주문 수정
         * @description 상태를 뺀 주문 내용을 요청 값으로 모두 바꿉니다. 비운 선택값은 지워집니다.
         */
        put: operations["updateOrder"];
        post?: never;
        /**
         * 주문 삭제
         * @description 주문과 함께 저장한 개인정보를 지웁니다. 되돌릴 수 없습니다.
         */
        delete: operations["deleteOrder"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 셀러 가입
         * @description 이메일과 비밀번호로 가입합니다. 이미 가입한 이메일이면 409를 돌려줍니다.
         */
        post: operations["createSeller"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 토큰 재발급
         * @description 리프레시 토큰으로 새 액세스 토큰과 새 리프레시 토큰을 받습니다. 쓴 리프레시 토큰은 다시 쓸 수 없고, 이미 쓴 토큰을 다시 보내면 그 셀러의 리프레시 토큰이 모두 무효가 됩니다. 다만 방금 쓴 토큰은 동시에 온 요청으로 보고 새 토큰을 줍니다. 토큰이 없거나 만료됐으면 401을 돌려줍니다. Authorization 헤더 없이 보냅니다.
         */
        post: operations["updateTokens"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers/me/withdrawal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 탈퇴
         * @description 비밀번호를 확인한 뒤 계정과 주문, 알림, 알림 설정, 체크리스트 기록을 모두 지웁니다. 되돌릴 수 없고, 이미 받은 토큰은 더 쓸 수 없습니다. 비밀번호가 틀리면 403을 돌려줍니다. 카카오로 가입한 계정은 비밀번호 없이 탈퇴하고 카카오 연결도 끊습니다.
         */
        post: operations["deleteSeller"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 로그아웃
         * @description 리프레시 토큰을 무효로 만듭니다. 이미 무효인 토큰을 보내도 성공합니다. 이미 받은 액세스 토큰은 만료될 때까지 쓸 수 있으니 클라이언트에서 지웁니다. Authorization 헤더 없이 보냅니다.
         */
        post: operations["logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 로그인
         * @description 이메일과 비밀번호가 맞으면 액세스 토큰과 리프레시 토큰을 돌려줍니다. 같은 이메일로 계속 실패하면 한동안 맞는 비밀번호로도 로그인할 수 없고 429를 돌려줍니다.
         */
        post: operations["login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers/login/kakao": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 카카오 로그인
         * @description 카카오 인가 코드로 로그인하고 액세스 토큰과 리프레시 토큰을 돌려줍니다. 처음이면 가입시킵니다. 카카오가 준 이메일로 이미 가입한 계정이 있으면 합치지 않고 409를 돌려줍니다. 인가 코드가 틀렸거나 이미 썼으면 401, 카카오와 통신하지 못하면 503을 돌려줍니다.
         */
        post: operations["loginWithKakao"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 내 주문 목록 조회
         * @description 내 주문을 최근에 등록한 순서로 돌려줍니다. 개인통관고유부호는 가려서 줍니다.
         */
        get: operations["getOrders"];
        put?: never;
        /**
         * 주문 등록
         * @description 주문을 등록합니다. 상태는 주문 접수(RECEIVED)로 시작합니다.
         */
        post: operations["createOrder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/notifications/read-all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 알림 모두 읽음 표시
         * @description 내 읽지 않은 알림을 모두 읽음으로 표시하고 표시한 수를 돌려줍니다. 읽지 않은 알림이 없어도 성공하고, 이미 읽은 알림의 읽은 시각은 바뀌지 않습니다.
         */
        post: operations["updateAllNotificationsRead"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/duty-estimates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 관부가세·마진 예상 계산
         * @description 목록통관 여부와 합산과세 위험, 예상 관부가세와 마진을 계산합니다. 환율을 비우면 관세청 과세환율을 쓰고, 계산에 쓴 환율과 기준 시각을 응답에 담습니다. 결과는 예상치이며 저장하지 않습니다.
         */
        post: operations["calculateDutyEstimate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/sellers/me/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 프로필 수정
         * @description 화면에 보여 줄 이름을 바꿉니다. 비워서 보내면 이름을 지웁니다.
         */
        patch: operations["updateProfile"];
        trace?: never;
    };
    "/api/v1/sellers/me/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 비밀번호 변경
         * @description 현재 비밀번호를 확인한 뒤 새 비밀번호로 바꿉니다. 바꾸면 이전 리프레시 토큰이 모두 무효가 되고, 응답으로 받은 새 토큰 한 쌍을 저장해 이어서 씁니다. 다른 기기는 액세스 토큰이 만료되면 다시 로그인해야 합니다. 현재 비밀번호가 틀리면 403, 새 비밀번호가 현재와 같으면 400을 돌려줍니다. 카카오로 가입한 계정은 비밀번호가 없어 400을 돌려줍니다.
         */
        patch: operations["updatePassword"];
        trace?: never;
    };
    "/api/v1/orders/{orderId}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 주문 상태 변경
         * @description 순서와 상관없이 어느 상태로든 바꿀 수 있습니다.
         */
        patch: operations["updateOrderStatus"];
        trace?: never;
    };
    "/api/v1/notifications/{notificationId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 알림 읽음 표시
         * @description 알림을 읽음으로 표시하거나 되돌립니다. 내 알림이 아니면 404를 돌려줍니다.
         */
        patch: operations["updateNotificationRead"];
        trace?: never;
    };
    "/api/v1/checklist-steps/{step}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 체크리스트 단계 완료 표시
         * @description 단계를 완료로 표시하거나 되돌립니다. 순서와 상관없이 표시할 수 있고, 같은 요청을 다시 보내도 결과가 같습니다.
         */
        patch: operations["updateChecklistStep"];
        trace?: never;
    };
    "/api/v1/sellers/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 내 정보 조회
         * @description 액세스 토큰의 주인인 셀러의 이메일, 로그인 수단, 이름, 사업자 정보를 돌려줍니다. 입력하지 않은 항목은 null입니다.
         */
        get: operations["getMe"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/orders/{orderId}/customs-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 주문의 통관 진행 조회
         * @description 주문의 국제 운송장번호로 관세청 화물통관 진행정보를 조회합니다. 운송장번호가 없으면 409, 관세청에 아직 정보가 없으면 404, 조회에 실패하면 503을 돌려줍니다. 결과는 잠시 캐시되며 조회한 시각을 함께 줍니다.
         */
        get: operations["getCustomsStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 내 알림 목록 조회
         * @description 내 알림을 최근 순으로 돌려주고 읽지 않은 알림 수를 함께 줍니다.
         */
        get: operations["getNotifications"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/manuals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 매뉴얼 목록 조회
         * @description 상황별 매뉴얼의 이름과 한 줄 설명을 돌려줍니다.
         */
        get: operations["getManuals"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/manuals/{situation}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 매뉴얼 상세 조회
         * @description 상황에 맞는 대응 순서와 고객 안내 문구를 돌려줍니다. isReviewed가 false면 검수 전 초안입니다.
         */
        get: operations["getManual"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/checklist-steps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시작 체크리스트 조회
         * @description 시작 준비 단계를 순서대로 돌려주고 내가 완료한 단계를 표시합니다.
         */
        get: operations["getChecklistSteps"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** @description 알림 설정 전체를 한꺼번에 바꿉니다. */
        NotificationSettingRequest: {
            /** @description 카카오 알림톡으로 받을지. true면 phoneNumber가 있어야 합니다. */
            isKakaoEnabled: boolean;
            /**
             * @description 알림톡을 받을 휴대전화 번호. 하이픈은 있어도 됩니다. 비우면 지워집니다.
             * @example 010-0000-0000
             */
            phoneNumber?: string | null;
            /** @description 이메일로 받을지 */
            isEmailEnabled: boolean;
            /** @description 통관 보류 알림. 필수 알림이라 true만 보낼 수 있습니다. */
            isCustomsHeldEnabled: boolean;
            /** @description 입항 알림 */
            isArrivalEnabled: boolean;
            /** @description 통관 완료·반출 알림 */
            isCustomsReleasedEnabled: boolean;
            /** @description 합산과세 주의 알림 */
            isCombinedTaxationEnabled: boolean;
            /** @description 체크리스트 마감 알림 */
            isChecklistDeadlineEnabled: boolean;
            /** @description 방해 금지 시간을 쓸지 */
            isQuietHoursEnabled: boolean;
            /**
             * @description 방해 금지 시작 시각. 한국 시간 HH:mm
             * @example 22:00
             */
            quietHoursStart: string;
            /**
             * @description 방해 금지 종료 시각. 한국 시간 HH:mm. 시작보다 이르면 다음 날로 봅니다.
             * @example 08:00
             */
            quietHoursEnd: string;
        };
        /** @description 공통 응답 */
        ApiResponseNotificationSettingResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["NotificationSettingResponse"];
        };
        /** @description 저장한 적이 없으면 기본값입니다. 채널과 방해 금지 시간은 저장만 하고 아직 발송에 쓰지 않습니다. */
        NotificationSettingResponse: {
            /** @description 카카오 알림톡으로 받을지 */
            isKakaoEnabled?: boolean;
            /** @description 알림톡을 받을 휴대전화 번호. 하이픈 없는 숫자 */
            phoneNumber?: string | null;
            /** @description 이메일로 받을지 */
            isEmailEnabled?: boolean;
            /** @description 통관 보류 알림. 필수 알림이라 항상 true입니다. */
            isCustomsHeldEnabled?: boolean;
            /** @description 입항 알림 */
            isArrivalEnabled?: boolean;
            /** @description 통관 완료·반출 알림 */
            isCustomsReleasedEnabled?: boolean;
            /** @description 합산과세 주의 알림 */
            isCombinedTaxationEnabled?: boolean;
            /** @description 체크리스트 마감 알림 */
            isChecklistDeadlineEnabled?: boolean;
            /** @description 방해 금지 시간을 쓸지 */
            isQuietHoursEnabled?: boolean;
            /**
             * @description 방해 금지 시작 시각. 한국 시간 HH:mm
             * @example 22:00
             */
            quietHoursStart?: string;
            /**
             * @description 방해 금지 종료 시각. 한국 시간 HH:mm
             * @example 08:00
             */
            quietHoursEnd?: string;
        };
        /** @description 네 항목을 한꺼번에 바꿉니다. 비우거나 뺀 항목은 지워집니다. */
        SellerBusinessRequest: {
            /**
             * @description 상호
             * @example 꾸대로상점
             */
            businessName?: string | null;
            /**
             * @description 사업자등록번호. 숫자 10자리이고 하이픈은 있어도 됩니다.
             * @example 000-00-00000
             */
            businessRegistrationNumber?: string | null;
            /**
             * @description 통신판매업 신고번호
             * @example 2026-서울마포-0000
             */
            mailOrderSalesNumber?: string | null;
            /** @description 관세청 전자상거래업자부호. 발급받지 않았으면 비웁니다. */
            ecommerceBusinessCode?: string | null;
        };
        /** @description 공통 응답 */
        ApiResponseSellerResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["SellerResponse"];
        };
        /** @description 입력하지 않은 항목은 null입니다. 가리지 않은 원래 값이니 화면에서 가려서 보여 줍니다. */
        SellerBusinessResponse: {
            /** @description 상호 */
            businessName?: string | null;
            /** @description 사업자등록번호. 하이픈 없는 숫자 10자리 */
            businessRegistrationNumber?: string | null;
            /** @description 통신판매업 신고번호 */
            mailOrderSalesNumber?: string | null;
            /** @description 관세청 전자상거래업자부호. null이면 아직 발급받지 않은 것입니다. */
            ecommerceBusinessCode?: string | null;
        };
        SellerResponse: {
            /**
             * Format: int64
             * @description 셀러 ID
             */
            id?: number;
            /** @description 이메일. 카카오로 가입했고 카카오가 이메일을 주지 않았으면 null */
            email?: string | null;
            /**
             * @description 가입한 로그인 수단
             * @enum {string}
             */
            loginProvider?: "EMAIL" | "KAKAO";
            /** @description 화면에 보여 줄 이름. 입력하지 않았으면 null */
            name?: string | null;
            /** @description 사업자 정보 */
            business?: components["schemas"]["SellerBusinessResponse"];
            /**
             * Format: date-time
             * @description 가입 시각(UTC)
             */
            createdAt?: string;
        };
        OrderRequest: {
            /** @description 상품명 */
            productName: string;
            /**
             * @description 구매처. 물건을 산 사이트나 앱
             * @example 메루카리
             */
            purchaseSource: string;
            /** @description 구매처 안에서 물건을 판 해외 판매자의 이름이나 ID. 합산과세 주의 알림이 판매자가 같은 주문을 찾는 데 씁니다. */
            overseasSellerName?: string | null;
            /**
             * Format: date
             * @description 구매일
             * @example 2026-11-28
             */
            purchaseDate: string;
            /** @description 물품 금액(엔) */
            itemPriceJpy: number;
            /** @description 일본 내 운임(엔) */
            localShippingFeeJpy: number;
            /** @description 수취인 이름. 암호화해서 저장합니다. */
            recipientName?: string | null;
            /** @description 개인통관고유부호. P와 숫자 12자리. 암호화해서 저장합니다. */
            personalCustomsCode?: string | null;
            /** @description 일본 내 송장번호 */
            localTrackingNumber?: string | null;
            /** @description 국제 운송장번호 */
            internationalTrackingNumber?: string | null;
            /** @description 메모 */
            memo?: string | null;
        };
        /** @description 공통 응답 */
        ApiResponseOrderResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["OrderResponse"];
        };
        OrderResponse: {
            /**
             * Format: int64
             * @description 주문 ID
             */
            id?: number;
            /** @description 상품명 */
            productName?: string;
            /** @description 구매처 */
            purchaseSource?: string;
            /** @description 해외 판매자의 이름이나 ID */
            overseasSellerName?: string | null;
            /**
             * Format: date
             * @description 구매일
             */
            purchaseDate?: string;
            /** @description 물품 금액(엔) */
            itemPriceJpy?: number;
            /** @description 일본 내 운임(엔) */
            localShippingFeeJpy?: number;
            /** @description 수취인 이름 */
            recipientName?: string | null;
            /** @description 개인통관고유부호 */
            personalCustomsCode?: string | null;
            /** @description 일본 내 송장번호 */
            localTrackingNumber?: string | null;
            /** @description 국제 운송장번호 */
            internationalTrackingNumber?: string | null;
            /**
             * @description 진행 상태
             * @enum {string}
             */
            status?: "RECEIVED" | "PURCHASED" | "WAREHOUSE_ARRIVED" | "IN_INTERNATIONAL_TRANSIT" | "IN_CUSTOMS" | "CUSTOMS_HELD" | "IN_DOMESTIC_TRANSIT" | "DELIVERED" | "CANCELED";
            /** @description 메모 */
            memo?: string | null;
            /** @description 자동 조회로 마지막에 확인한 통관 상태. 관세청이 준 값 그대로입니다. */
            customsStatus?: string | null;
            /**
             * Format: date-time
             * @description 통관 상태를 마지막으로 확인한 시각(UTC)
             */
            customsCheckedAt?: string | null;
            /**
             * Format: date-time
             * @description 등록 시각(UTC)
             */
            createdAt?: string;
            /**
             * Format: date-time
             * @description 마지막 수정 시각(UTC)
             */
            updatedAt?: string;
        };
        SignUpRequest: {
            /**
             * Format: email
             * @description 로그인에 쓸 이메일
             * @example seller@example.com
             */
            email: string;
            /** @description 비밀번호. 공백 없는 영문·숫자·특수문자 8~64자 */
            password: string;
        };
        RefreshTokenRequest: {
            /** @description 로그인이나 재발급 때 받은 리프레시 토큰 */
            refreshToken: string;
        };
        /** @description 공통 응답 */
        ApiResponseTokenResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["TokenResponse"];
        };
        TokenResponse: {
            /** @description Authorization 헤더에 Bearer로 넣을 토큰 */
            accessToken?: string;
            /**
             * Format: date-time
             * @description 액세스 토큰 만료 시각(UTC)
             */
            expiresAt?: string;
            /** @description 액세스 토큰을 다시 받을 때 쓰는 토큰. 한 번 쓰면 새 값으로 바뀝니다. */
            refreshToken?: string;
            /**
             * Format: date-time
             * @description 리프레시 토큰 만료 시각(UTC)
             */
            refreshTokenExpiresAt?: string;
        };
        WithdrawalRequest: {
            /** @description 본인 확인용 현재 비밀번호. 카카오로 가입한 계정은 보내지 않습니다. */
            password?: string | null;
        };
        /** @description 공통 응답 */
        ApiResponseVoid: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: unknown;
        };
        LoginRequest: {
            /**
             * @description 가입한 이메일
             * @example seller@example.com
             */
            email: string;
            /** @description 비밀번호 */
            password: string;
        };
        KakaoLoginRequest: {
            /** @description 카카오 로그인 화면이 Redirect URI로 돌려준 인가 코드. 한 번만 쓸 수 있습니다. */
            code: string;
            /** @description 인가 코드를 받을 때 쓴 Redirect URI. 카카오에 등록한 값과 같아야 합니다. */
            redirectUri: string;
        };
        /** @description 공통 응답 */
        ApiResponseNotificationReadAllResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["NotificationReadAllResponse"];
        };
        NotificationReadAllResponse: {
            /**
             * Format: int32
             * @description 이번 요청으로 읽음 처리한 알림 수. 읽지 않은 알림이 없었으면 0
             */
            readCount?: number;
        };
        DutyEstimateRequest: {
            /**
             * @description 일본 판매처에 낸 물품 금액(엔)
             * @example 18000
             */
            itemPriceJpy: number;
            /**
             * @description 일본 내 운임(엔). 물품가격에 포함됩니다.
             * @example 800
             */
            localShippingFeeJpy: number;
            /**
             * @description 같은 수취인이 같은 날 같은 해외 판매자에게서 따로 구매한 다른 물품가격 합계(엔). 없으면 0
             * @example 0
             */
            sameDayOtherItemPriceJpy: number;
            /**
             * @description 한국까지의 국제 배송비(원)
             * @example 12000
             */
            internationalShippingFeeKrw: number;
            /**
             * @description 품목의 관세율(%). 셀러가 확인한 값을 넣습니다.
             * @example 8
             */
            dutyRatePercent: number;
            /**
             * @description 1엔당 원화 환율. 달러 환율과 함께 비우면 관세청 과세환율을 씁니다.
             * @example 9.2
             */
            jpyToKrwRate?: number;
            /**
             * @description 1달러당 원화 환율. 엔 환율과 함께 비우면 관세청 과세환율을 씁니다.
             * @example 1380
             */
            usdToKrwRate?: number;
            /**
             * @description 고객에게 받는 판매가(원)
             * @example 250000
             */
            sellingPriceKrw: number;
            /**
             * @description 판매 채널 수수료율(%)
             * @example 5.5
             */
            salesFeeRatePercent: number;
            /**
             * @description 관부가세를 셀러가 부담하면 true. true면 마진에서 예상 관부가세를 뺍니다.
             * @example false
             */
            isTaxPaidBySeller: boolean;
        };
        /** @description 공통 응답 */
        ApiResponseDutyEstimateResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["DutyEstimateResponse"];
        };
        /** @description 모든 금액은 응답에 담긴 환율로 계산한 예상치입니다. */
        DutyEstimateResponse: {
            /** @description 물품가격(물품 금액 + 일본 내 운임)의 달러 환산값 */
            itemPriceUsd?: number;
            /** @description 목록통관 기준 금액(달러) */
            listClearanceLimitUsd?: number;
            /** @description 물품가격이 기준 금액 이하라 관부가세가 면제되는지 */
            isListClearance?: boolean;
            /** @description 이 건은 기준 이하지만 같은 날 같은 해외 판매자에게서 산 구매분과 합치면 기준을 넘는지 */
            isCombinedTaxationRisk?: boolean;
            /** @description 예상 과세가격(원). 면세면 0 */
            taxableAmountKrw?: number;
            /** @description 예상 관세(원) */
            estimatedDutyKrw?: number;
            /** @description 예상 부가세(원) */
            estimatedVatKrw?: number;
            /** @description 예상 관세와 부가세의 합(원) */
            estimatedTaxKrw?: number;
            /** @description 매입 원가(원). 물품가격을 원화로 바꾼 값 */
            purchaseCostKrw?: number;
            /** @description 판매 채널 수수료(원) */
            salesFeeKrw?: number;
            /** @description 예상 마진(원) */
            estimatedMarginKrw?: number;
            /** @description 판매가 대비 예상 마진율(%) */
            estimatedMarginRatePercent?: number;
            /** @description 계산에 쓴 1엔당 원화 환율 */
            jpyToKrwRate?: number;
            /** @description 계산에 쓴 1달러당 원화 환율 */
            usdToKrwRate?: number;
            /**
             * @description 환율 출처. CUSTOMS는 관세청 과세환율, SELLER_INPUT은 요청에 담긴 값
             * @enum {string}
             */
            exchangeRateSource?: "CUSTOMS" | "SELLER_INPUT";
            /**
             * Format: date
             * @description 과세환율 적용 개시일(한국 날짜). 셀러가 넣은 환율이면 null
             */
            exchangeRateAppliedFrom?: string | null;
            /**
             * Format: date-time
             * @description 과세환율을 조회한 시각(UTC). 셀러가 넣은 환율이면 null
             */
            exchangeRateFetchedAt?: string | null;
        };
        SellerProfileRequest: {
            /**
             * @description 화면에 보여 줄 이름. 비우면 지웁니다.
             * @example 홍길동
             */
            name?: string | null;
        };
        PasswordChangeRequest: {
            /** @description 본인 확인용 현재 비밀번호 */
            currentPassword: string;
            /** @description 새 비밀번호. 공백 없는 영문·숫자·특수문자 8~64자. 현재 비밀번호와 달라야 합니다. */
            newPassword: string;
        };
        OrderStatusRequest: {
            /**
             * @description 바꿀 상태
             * @enum {string}
             */
            status: "RECEIVED" | "PURCHASED" | "WAREHOUSE_ARRIVED" | "IN_INTERNATIONAL_TRANSIT" | "IN_CUSTOMS" | "CUSTOMS_HELD" | "IN_DOMESTIC_TRANSIT" | "DELIVERED" | "CANCELED";
        };
        NotificationReadRequest: {
            /** @description 읽었으면 true, 읽지 않음으로 되돌리면 false */
            isRead: boolean;
        };
        /** @description 공통 응답 */
        ApiResponseNotificationResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["NotificationResponse"];
        };
        NotificationResponse: {
            /**
             * Format: int64
             * @description 알림 ID
             */
            id?: number;
            /**
             * @description 알림 종류
             * @enum {string}
             */
            type?: "CUSTOMS_STATUS_CHANGED" | "COMBINED_TAXATION_WARNING";
            /**
             * Format: int64
             * @description 관련 주문 ID
             */
            orderId?: number | null;
            /** @description 알림 문구 */
            message?: string;
            /** @description 읽었는지 */
            isRead?: boolean;
            /**
             * Format: date-time
             * @description 읽은 시각(UTC)
             */
            readAt?: string | null;
            /**
             * Format: date-time
             * @description 알림이 만들어진 시각(UTC)
             */
            createdAt?: string;
        };
        ChecklistStepRequest: {
            /** @description 완료했으면 true, 되돌리면 false */
            isCompleted: boolean;
        };
        /** @description 공통 응답 */
        ApiResponseChecklistStepResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["ChecklistStepResponse"];
        };
        ChecklistStepResponse: {
            /**
             * @description 단계
             * @enum {string}
             */
            step?: "BUSINESS_REGISTRATION" | "MAIL_ORDER_REPORT" | "CUSTOMS_ECOMMERCE_CODE" | "SMARTSTORE_OVERSEAS_PERMISSION" | "FORWARDING_AGENT";
            /**
             * Format: int32
             * @description 단계 순서. 1부터 시작합니다.
             */
            order?: number;
            /**
             * @description 단계 이름
             * @example 사업자등록
             */
            title?: string;
            /** @description 완료했는지 */
            isCompleted?: boolean;
            /**
             * Format: date-time
             * @description 완료로 표시한 시각(UTC). 완료하지 않았으면 null
             */
            completedAt?: string | null;
        };
        /** @description 공통 응답 */
        ApiResponseOrderListResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["OrderListResponse"];
        };
        OrderListResponse: {
            /** @description 주문 목록. 최근에 등록한 주문이 먼저 옵니다. */
            orders?: components["schemas"]["OrderSummaryResponse"][];
            /**
             * Format: int32
             * @description 현재 페이지 번호. 0부터 시작합니다.
             */
            page?: number;
            /** @description 다음 페이지가 있는지 */
            hasNext?: boolean;
        };
        OrderSummaryResponse: {
            /**
             * Format: int64
             * @description 주문 ID
             */
            id?: number;
            /** @description 상품명 */
            productName?: string;
            /** @description 구매처 */
            purchaseSource?: string;
            /**
             * Format: date
             * @description 구매일
             */
            purchaseDate?: string;
            /** @description 물품 금액(엔) */
            itemPriceJpy?: number;
            /** @description 수취인 이름 */
            recipientName?: string | null;
            /** @description 가린 개인통관고유부호. 전체 값은 상세 조회에서 줍니다. */
            maskedPersonalCustomsCode?: string | null;
            /** @description 국제 운송장번호 */
            internationalTrackingNumber?: string | null;
            /**
             * @description 진행 상태
             * @enum {string}
             */
            status?: "RECEIVED" | "PURCHASED" | "WAREHOUSE_ARRIVED" | "IN_INTERNATIONAL_TRANSIT" | "IN_CUSTOMS" | "CUSTOMS_HELD" | "IN_DOMESTIC_TRANSIT" | "DELIVERED" | "CANCELED";
            /** @description 자동 조회로 마지막에 확인한 통관 상태. 관세청이 준 값 그대로입니다. */
            customsStatus?: string | null;
            /**
             * Format: date-time
             * @description 마지막 수정 시각(UTC)
             */
            updatedAt?: string;
        };
        /** @description 공통 응답 */
        ApiResponseCustomsStatusResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["CustomsStatusResponse"];
        };
        CustomsEventResponse: {
            /**
             * @description 처리 구분
             * @example 반출신고
             */
            type?: string;
            /**
             * Format: date-time
             * @description 처리 시각(UTC)
             */
            processedAt?: string | null;
            /** @description 장치장 이름 */
            location?: string;
            /** @description 처리 내용 */
            detail?: string;
        };
        CustomsStatusResponse: {
            /**
             * Format: int64
             * @description 주문 ID
             */
            orderId?: number;
            /** @description 조회에 쓴 국제 운송장번호 */
            internationalTrackingNumber?: string;
            /** @description 관세청 화물관리번호 */
            cargoManagementNumber?: string;
            /**
             * @description 통관 진행 상태. 관세청이 준 값 그대로입니다.
             * @example 통관목록심사완료
             */
            clearanceStatus?: string;
            /**
             * @description 화물 진행 상태. 관세청이 준 값 그대로입니다.
             * @example 반출완료
             */
            progressStatus?: string;
            /**
             * Format: date-time
             * @description 마지막 처리 시각(UTC)
             */
            processedAt?: string | null;
            /** @description 단계별 이력 */
            events?: components["schemas"]["CustomsEventResponse"][];
            /**
             * Format: date-time
             * @description 관세청에서 조회한 시각(UTC). 캐시된 결과면 과거 시각입니다.
             */
            fetchedAt?: string;
        };
        /** @description 공통 응답 */
        ApiResponseNotificationListResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["NotificationListResponse"];
        };
        NotificationListResponse: {
            /** @description 알림 목록. 최근 알림이 먼저 옵니다. */
            notifications?: components["schemas"]["NotificationResponse"][];
            /**
             * Format: int64
             * @description 읽지 않은 알림 수
             */
            unreadCount?: number;
            /**
             * Format: int32
             * @description 현재 페이지 번호. 0부터 시작합니다.
             */
            page?: number;
            /** @description 다음 페이지가 있는지 */
            hasNext?: boolean;
        };
        /** @description 공통 응답 */
        ApiResponseListManualSummaryResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["ManualSummaryResponse"][];
        };
        ManualSummaryResponse: {
            /**
             * @description 상황
             * @enum {string}
             */
            situation?: "CUSTOMS_HOLD" | "CUSTOMS_CODE_ERROR" | "CUSTOMS_CODE_EXPIRED" | "OVERSEAS_OUT_OF_STOCK" | "DELIVERY_DELAY" | "DELIVERY_DAMAGE";
            /**
             * @description 상황 이름
             * @example 통관 보류
             */
            title?: string;
            /** @description 한 줄 설명 */
            summary?: string;
            /** @description 검수를 마친 내용인지. false면 초안이라고 표시해야 합니다. */
            isReviewed?: boolean;
        };
        /** @description 공통 응답 */
        ApiResponseManualResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["ManualResponse"];
        };
        CustomerNoticeResponse: {
            /**
             * @description 문구를 쓰는 때
             * @example 보류를 처음 알릴 때
             */
            title?: string;
            /** @description 고객에게 보낼 문구. {상품명}처럼 중괄호로 묶인 부분은 셀러가 바꿔 씁니다. */
            body?: string;
        };
        ManualResponse: {
            /**
             * @description 상황
             * @enum {string}
             */
            situation?: "CUSTOMS_HOLD" | "CUSTOMS_CODE_ERROR" | "CUSTOMS_CODE_EXPIRED" | "OVERSEAS_OUT_OF_STOCK" | "DELIVERY_DELAY" | "DELIVERY_DAMAGE";
            /**
             * @description 상황 이름
             * @example 통관 보류
             */
            title?: string;
            /** @description 한 줄 설명 */
            summary?: string;
            /** @description 셀러가 할 일. 순서대로 따릅니다. */
            steps?: string[];
            /** @description 고객 안내 문구 */
            customerNotices?: components["schemas"]["CustomerNoticeResponse"][];
            /** @description 참고한 공식 자료. 없으면 빈 배열 */
            sources?: components["schemas"]["ManualSourceResponse"][];
            /** @description 검수를 마친 내용인지. false면 초안이라고 표시해야 합니다. */
            isReviewed?: boolean;
        };
        ManualSourceResponse: {
            /**
             * @description 자료 이름
             * @example 관세청 UNIPASS
             */
            name?: string;
            /** @description 자료 주소 */
            url?: string;
        };
        /** @description 공통 응답 */
        ApiResponseListChecklistStepResponse: {
            /** @description 결과 코드. 성공이면 SUCCESS, 실패면 오류 코드 */
            code?: string;
            /** @description 결과 설명 */
            message?: string;
            /** @description 응답 데이터. 실패했거나 돌려줄 값이 없으면 null */
            data?: components["schemas"]["ChecklistStepResponse"][];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getNotificationSetting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseNotificationSettingResponse"];
                };
            };
        };
    };
    updateNotificationSetting: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NotificationSettingRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseNotificationSettingResponse"];
                };
            };
        };
    };
    updateBusiness: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SellerBusinessRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseSellerResponse"];
                };
            };
        };
    };
    getOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orderId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseOrderResponse"];
                };
            };
        };
    };
    updateOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orderId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrderRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseOrderResponse"];
                };
            };
        };
    };
    deleteOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orderId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseVoid"];
                };
            };
        };
    };
    createSeller: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SignUpRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseSellerResponse"];
                };
            };
        };
    };
    updateTokens: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RefreshTokenRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseTokenResponse"];
                };
            };
        };
    };
    deleteSeller: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WithdrawalRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseVoid"];
                };
            };
        };
    };
    logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RefreshTokenRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseVoid"];
                };
            };
        };
    };
    login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseTokenResponse"];
                };
            };
        };
    };
    loginWithKakao: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["KakaoLoginRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseTokenResponse"];
                };
            };
        };
    };
    getOrders: {
        parameters: {
            query?: {
                /** @description 이 상태의 주문만 조회합니다. 비우면 전체를 조회합니다. */
                status?: "RECEIVED" | "PURCHASED" | "WAREHOUSE_ARRIVED" | "IN_INTERNATIONAL_TRANSIT" | "IN_CUSTOMS" | "CUSTOMS_HELD" | "IN_DOMESTIC_TRANSIT" | "DELIVERED" | "CANCELED";
                /** @description 페이지 번호. 0부터 시작합니다. */
                page?: number;
                /** @description 한 페이지의 주문 수. 최대 100 */
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseOrderListResponse"];
                };
            };
        };
    };
    createOrder: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrderRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseOrderResponse"];
                };
            };
        };
    };
    updateAllNotificationsRead: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseNotificationReadAllResponse"];
                };
            };
        };
    };
    calculateDutyEstimate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DutyEstimateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseDutyEstimateResponse"];
                };
            };
        };
    };
    updateProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SellerProfileRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseSellerResponse"];
                };
            };
        };
    };
    updatePassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PasswordChangeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseTokenResponse"];
                };
            };
        };
    };
    updateOrderStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orderId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OrderStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseOrderResponse"];
                };
            };
        };
    };
    updateNotificationRead: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                notificationId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NotificationReadRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseNotificationResponse"];
                };
            };
        };
    };
    updateChecklistStep: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                step: "BUSINESS_REGISTRATION" | "MAIL_ORDER_REPORT" | "CUSTOMS_ECOMMERCE_CODE" | "SMARTSTORE_OVERSEAS_PERMISSION" | "FORWARDING_AGENT";
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChecklistStepRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseChecklistStepResponse"];
                };
            };
        };
    };
    getMe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseSellerResponse"];
                };
            };
        };
    };
    getCustomsStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                orderId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseCustomsStatusResponse"];
                };
            };
        };
    };
    getNotifications: {
        parameters: {
            query?: {
                /** @description 페이지 번호. 0부터 시작합니다. */
                page?: number;
                /** @description 한 페이지의 알림 수. 최대 100 */
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseNotificationListResponse"];
                };
            };
        };
    };
    getManuals: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseListManualSummaryResponse"];
                };
            };
        };
    };
    getManual: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                situation: "CUSTOMS_HOLD" | "CUSTOMS_CODE_ERROR" | "CUSTOMS_CODE_EXPIRED" | "OVERSEAS_OUT_OF_STOCK" | "DELIVERY_DELAY" | "DELIVERY_DAMAGE";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseManualResponse"];
                };
            };
        };
    };
    getChecklistSteps: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResponseListChecklistStepResponse"];
                };
            };
        };
    };
}
