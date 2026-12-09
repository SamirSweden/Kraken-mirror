import EthBanner from "../components/shared/banners/EthBanner"
import EthNav from "../components/shared/header/EthNav"



const PaymePage = () => {
    return <>
        <div className={'bg-black min-h-screen select-none'}>
            <EthNav />
            <EthBanner />
        </div>
    </>
}

export default PaymePage

