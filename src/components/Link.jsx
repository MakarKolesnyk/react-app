function Link(props){
    const {content, href} = props
    return <a href={href}>{content}</a>
}

export default Link