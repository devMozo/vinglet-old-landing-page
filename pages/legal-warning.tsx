import type {NextPage} from 'next';

import Header from "../src/components/Header/Header";
import Footer from "../src/components/Footer/Footer";
import {useAnalytics} from "../src/libs/analytics/useAnalytics";

const MailToVinglet = () => <a className="text-blue-600" href="mailto:info@vinglet.com"> info@vinglet.com </a>;

const LegalWarning: NextPage = () => {
    const { pageView } = useAnalytics();

    pageView("/legal-warning");

    return (
        <>
            <div className="bg-white pb-6 sm:pb-8 lg:pb-12">
                <div className="max-w-screen-2xl px-4 md:px-8 mx-auto">
                    <Header/>
                </div>
            </div>

            <div className="bg-white pb-28 sm:pb-32 lg:pb-44">
                <div className="max-w-screen-md px-4 md:px-8 mx-auto">
                    <h1 className="text-gray-800 text-2xl sm:text-3xl font-bold text-center mb-4 md:mb-6">
                        Legal Warning
                    </h1>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        1.- Right to information
                        <br /><br />
                        We inform you that this website is owned by VINGLET HUB DE INNOVACIÓN S.L. and/or its subsidiaries and/or affiliates (hereinafter, &quot;VINGLET&quot;), with legal and tax domicile at Ronda de Sant Pere, 16, Barcelona, Spain, registered in the Mercantile Registry of Barcelona with CIF number B01963081.
                        <br />
                        The access and/or use of the website attributes the condition of the user, and accepts, from said access and/or use this Legal Notice.
                        <br />
                        The Users and/or Offeror User (hereinafter, the &quot;Users&quot;) can contact VINGLET through the following email address: <MailToVinglet />
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        2.- Use of the website and/or App (hereinafter the &quot;Website&quot;)
                        <br /><br />
                        Users assume responsibility for the use of the website. The Website may provide access to a multitude of texts, graphics, drawings, designs, photographs, multimedia content, and information (hereinafter, &quot;Content&quot;) belonging to VINGLET or to third parties to which Users may have access.
                        <br />
                        Users undertake to make appropriate use of the services offered for the link between both categories of Users, through the Website and, by way of example, but not limitation, not to use them to:
                        <br /><br />
                        <ul className="list-disc list-inside text-gray-500 sm:text-lg mb-6 md:mb-8">
                            <li> Incur in illegal activities, illegal or contrary to good faith and public order. </li>
                            <li> Cause damage to the physical and logical systems of the VINGLET Website, its suppliers, or third parties.</li>
                            <li> Introduce or spread computer viruses or any other physical or logical systems that are capable of causing the aforementioned damage. </li>
                            <li> Attempt to access, use and/or manipulate the data of VINGLET, third-party providers, and other users. </li>
                            <li> Reproduce or copy, distribute, allow public access through any form of public communication, transform or modify the Contents, unless authorized by VINGLET. </li>
                            <li> Delete, hide or manipulate the Contents subject to intellectual or industrial property rights and other data identifying said rights of VINGLET or third parties incorporated into the Contents, as well as the technical protection devices or any information mechanisms that may be inserted in the Contents.</li>
                        </ul>
                        VINGLET warns that the materials contained in this website have been included for informational purposes only, and are therefore insufficient to make decisions or take positions in a specific case.
                        <br />
                        Users must take into account that the materials contained in this website may not reflect the most recent legislative or jurisprudential status on the issues analyzed. Also, these materials may be modified, developed, or updated without prior notice.
                        <br />
                        VINGLET will have the right to investigate and report any of the aforementioned conducts in accordance with the Law, as well as to collaborate with the authorities in the investigation of said actions.
                        <br />
                        VINGLET may temporarily suspend access to the Website without prior notice due to maintenance, repair, update, or improvement operations. However, whenever circumstances permit, VINGLET will notify Users, sufficiently in advance, of the expected date for the suspension of the Mobile Application and/or the Site. VINGLET is not responsible for the use that Users may make of the Contents included on the Website.
                        <br />
                        Likewise, it is stated that the specific terms and conditions of use of the site may be known in greater depth by accessing our terms and conditions.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        3.- Intellectual and Industrial Property
                        <br /><br />
                        All the intellectual property rights of the Content of the website and its graphic design are the exclusive property of VINGLET, or of a third party that has authorized the use of these, for which reason it is VINGLET who is responsible for the exclusive exercise of the rights exploitation of these. For this reason and by virtue of the provisions of the applicable legislation on Intellectual and Industrial Property Rights.
                        <br />
                        VINGLET does not grant any license or authorization of use of any kind on its intellectual and industrial property rights or on any other property or right related to the website, or its Contents.
                        <br />
                        The reproduction and temporary storage of the contents of the website is allowed as long as it is strictly necessary for the use and visualization of the Website from a personal computer.
                        <br />
                        The legitimacy of the intellectual or industrial property rights corresponding to the Contents provided by the users is their exclusive responsibility, for which the Users will hold VINGLET harmless from any claim by third parties derived from the illicit use of the Contents on the Website.
                        <br />
                    </p>
                    <br />
                    <h2 className="text-gray-800 text-2xl sm:text-3xl font-bold text-center mb-4 md:mb-6">
                        Trademark and Copyright Policy
                    </h2>
                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        Vinglet respects the intellectual property rights of our Users, participating institutions, and other third parties, and expects our Users to do the same when using the Services. We have adopted and implemented the Vinglet Copyright and Trademark Policy in accordance with applicable law.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        4.- Responsibility and Guarantees
                        <br /><br />
                        VINGLET declares that it has adopted the necessary measures that, within its possibilities and the state of technology, allow the proper functioning of its Website, as well as the absence of viruses and harmful components. However, VINGLET cannot be held responsible for:
                        <br /><br />
                        <ul className="list-disc list-inside text-gray-500 sm:text-lg mb-6 md:mb-8">
                            <li> The continuity and availability of the Contents and/or the effective functioning of the Mobile Application and the Site. </li>
                            <li> The absence of errors in said Content or the correction of any defect that may occur. </li>
                            <li> The absence of viruses and/or other harmful components. </li>
                            <li> The damages caused by any person who violates VINGLET&apos;s security systems. </li>
                        </ul>
                        The contributions that can be found on these pages have been made for informational purposes only. VINGLET does not guarantee the integrity, accuracy and timeliness of its content.
                        <br />
                        VINGLET does not assume any responsibility for the links to other web pages that are on the Website, being able to direct the User to other websites over which VINGLET has no control, so the inclusion of links to other websites does not implies the approval of its contents by VINGLET or the existence of any type of association between VINGLET and its owners. Therefore, Users access the Content under their sole responsibility and in the conditions of use that govern them.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        5.- Duration and modification
                        <br /><br />
                        This Legal Notice will be in force indefinitely, and VINGLET may make changes to the conditions specified therein, and which will come into force from the moment of its publication.
                        <br />
                        VINGLET may delete, add or change both the Contents and the linking space embodied in the Mobile Application and the Website, as well as the way in which they are located or presented. The conditions that are published at the moment in which the Users access the VINGLET Website are understood as valid.
                        <br />
                        The access and/or use of the Website will be understood as an acceptance by the Users of this Legal Notice and its conditions and, where appropriate, the changes made to them.
                    </p>
                </div>
            </div>

            <Footer/>
        </>
    )
}

export default LegalWarning;
