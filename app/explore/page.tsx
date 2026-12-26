import EthBanner from "../components/shared/banners/EthBanner"
import EthNav from "../components/shared/header/EthNav"
import SeeBtn from "../components/UI/SeeBtn"



const PaymePage = () => {
    return <>
        <div className={'bg-black min-h-screen select-none'}>
            <EthNav />
            <EthBanner />
            <SeeBtn />
        </div>
    </>
}

export default PaymePage

