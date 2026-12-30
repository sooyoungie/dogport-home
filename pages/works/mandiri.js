import { Container, Badge, Link, List, ListItem } from "@chakra-ui/react";
import { ExternalLinkIcon } from "@chakra-ui/icons";
import { Title, WorkImage, Meta } from "../../components/work";
import P from "../../components/paragraph";
import Layout from "../../components/layouts/article";

const Work = () => {
    return (
        <Layout title="Mandiri">
            <Container>
                <Title>
                    Mandiri <Badge>2026</Badge>
                </Title>
                <P>
                    Largest State-owned bank in Indonesia. Regulated by OJK and Bank Indonesia, with customer deposits insured by the Indonesia Deposit Insurance Corporation (LPS) up to Rp 2 billion per customer per bank
                </P>
                <List ml={4} my={4}>
                    <ListItem>
                        <Meta>Website</Meta>
                        <Link href="https://www.bankmandiri.co.id" target="_blank">
                        https://www.bankmandiri.co.id<ExternalLinkIcon mx="2px" />
                        </Link>
                    </ListItem>
                    <ListItem>
                        <Meta>Platform</Meta>
                        <span>Windows/macOS, Android/IOS</span>
                    </ListItem>
                    <ListItem>
                        <Meta>Stack</Meta>
                        <span>Angular, ngrx, Custom Angular Library, Vue, Miniprogram, AI Workflow</span>
                    </ListItem>
                </List>
                <WorkImage src="/images/works/mandiri-eyecatcher.jpg" alt="Mandiri" />
                {/* <WorkImage src="/images/works/dogport_02.png" alt="Dogport" />
                <WorkImage src="/images/works/dogport_03.png" alt="Dogport" /> */}
            </Container>
        </Layout>
    )
}

export default Work;