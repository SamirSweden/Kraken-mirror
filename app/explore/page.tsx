import EthBanner from "../components/shared/banners/EthBanner"
import EthNav from "../components/shared/header/EthNav"
import { CardCrypto } from "../components/UI/CardCrypto"



const PaymePage = () => {
    return <>
        <div className={'bg-black min-h-screen select-none'}>
            <EthNav />
            <EthBanner />
            <CardCrypto />
        </div>
    </>
}

export default PaymePage

