import { Layout} from 'antd';

const {Footer} = Layout;

const FooterComponent = ()=>(
    <Footer style={{ textAlign: 'center' }}>
    Todos los derechos reservados ©{new Date().getFullYear()} Creado por Ashley, Loreiny y Eladio
  </Footer>
)

export default FooterComponent