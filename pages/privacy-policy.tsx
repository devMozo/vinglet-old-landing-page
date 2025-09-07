import type {NextPage} from 'next';

import Header from "../src/components/Header/Header";
import Footer from "../src/components/Footer/Footer";
import {useAnalytics} from "../src/libs/analytics/useAnalytics";

const MailToVinglet = () => <a className="text-blue-600" href="mailto:info@vinglet.com"> info@vinglet.com </a>;

const PrivacyPolicy: NextPage = () => {
    const { pageView } = useAnalytics();

    pageView("/privacy-policy");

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
                        Privacy Policy
                    </h1>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        1.- Who is responsible for processing your data?
                        <br /><br />
                        The person responsible for processing your personal data is VINGLET HUB DE INNOVACIÓN S.L. (hereinafter, &quot;VINGLET&quot;), with registered office at Ronda de Sant Pere, 16, Barcelona, Spain.
                        <br />
                        We inform you that the ownership of the Website of
                        <a className="text-blue-600" href="https://vinglet.com/"> https://vinglet.com/ </a>
                        (hereinafter, &quot;the Website&quot;), belongs to VINGLET.
                        <br />
                        The access and/or use of the Website, attributes the condition of User (hereinafter, the &quot;User&quot;), and implies the acceptance, from said access and/or use, of this Privacy Policy.
                        <br />
                        Users may contact VINGLET at the following email address:
                        <MailToVinglet />
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        2.- Why is VINGLET entitled to carry out data processing?
                        <br /><br />
                        VINGLET is entitled to process your data in order to be able to carry out, as a mere technical intermediary, the link between the Offering Users and the Users.
                        <br />
                        VINGLET takes the protection of your privacy and personal data very seriously. Therefore, your personal information is kept secure and treated with the utmost care.
                        <br />
                        This Privacy Policy regulates the access and use of the Website (hereinafter, the &quot;Access and Use of the Site&quot;) that are available to Users interested in linking to the Website.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        3.- What are the purposes of the processing of your personal data by VINGLET?
                        <br /><br />
                        Your personal data collected by VINGLET may be used for the following purposes, according to the consent granted in the corresponding registration form:
                        <br />
                        Link both categories of Users on the Website.
                        <br />
                        The sending of commercial communications and/or Newsletters by VINGLET and on behalf of third parties:
                        <br />
                        If the User has so consented, their personal data may be used to send them by letter, telephone, email, SMS/MMS, or by other equivalent means of electronic communication, commercial communications or information from companies related to the sectors of :
                        <br />
                        Telecommunications: Telecommunications and technology products and services.
                        <br />
                        Marketing or commercial prospecting.
                        <br />
                        Transfers of personal data to third-party companies: If the User has so consented, their data may be transferred to companies related to the sectors listed and detailed in point 3.2.
                        <br />
                        The purpose of the transfer will be the sending, by letter, telephone, email, SMS/MMS, or by other equivalent means of electronic communication by these companies of information and commercial communications that may be of interest to you.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        4.- Veracity of the data provided by the Users and data of minors
                        <br /><br />
                        Users guarantee that the personal data provided is true and is responsible for notifying VINGLET of any changes to it. Users will be responsible, in any case, for the veracity of the data provided, VINGLET reserving the right to exclude from the functions provided on the Website and/or App any User who has provided false data, without prejudice to the other actions that proceed in law.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        5.- Data preservation
                        <br /><br />
                        The personal data provided will be kept by VINGLET as long as the Users do not express their wish to unsubscribe from the Website and/or App, and this in order to receive information about the company&apos;s products.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        6.- Rights of Users in relation to their data
                        <br /><br />
                        Users have the right to:
                        <br /><br />
                        <ul className="list-disc list-inside text-gray-500 sm:text-lg mb-6 md:mb-8">
                            <li>Access your personal data.</li>
                            <li>Request the rectification of inaccurate data.</li>
                            <li>Request its deletion.</li>
                            <li>Request the limitation of the processing of your data.</li>
                            <li>Oppose the processing of your data.</li>
                            <li>Request your portability.</li>
                            <li>Not be subject to automated individual decisions.</li>
                            <li>In addition, Users may exercise their right to be forgotten.</li>
                            <li>Users can exercise all these rights at the following email address <MailToVinglet /> indicating the reason for their request and providing a copy of their National Identity Document (D.N.I.) or Passport.</li>
                        </ul>
                        Users can also send their requests by regular mail to the following address:
                        <br /><br />

                        <blockquote
                            className="text-gray-500 sm:text-lg italic border-l-4 pl-4 md:pl-6 mb-6 md:mb-8">
                            VINGLET HUB OF INNOVATION S.L.
                            <br />
                            Ronda de Sant Pere, 16
                            <br />
                            Barcelona
                            <br />
                            SPAIN
                        </blockquote>

                        Without prejudice to any other administrative appeal or legal action, Users shall have the right to file a claim with a Control Authority, particularly in the Member State in which they have their habitual residence, place of work or place of the alleged infringement, in in the event that you consider that the processing of your personal data is not appropriate to the regulations, as well as in the event that the exercise of your rights is not satisfied.
                        <br />
                        The control authority before which the claim has been filed will inform the claimant about the course and the result of the claim.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        7.- Data security
                        <br /><br />
                        The protection of the privacy and personal data of the Users is very important for VINGLET. Therefore, VINGLET does everything in its power to prevent your data from being used inappropriately, allowing access to them only to authorized personnel.
                        <br />
                        VINGLET maintains the security levels of personal data protection in accordance with the applicable regulations and has established all the technical means at its disposal to prevent the loss, misuse, alteration, unauthorized access and theft of the data that Users provide through of the Website without prejudice to informing you that security measures on the Internet are not impregnable.
                        <br />
                        VINGLET undertakes to comply with the duty of secrecy and confidentiality regarding personal data in accordance with the applicable legislation, as well as to grant them a secure treatment in international data assignments and transfers that, where appropriate, may occur.
                        <br />
                        To register as an Offeror User and/or User of the Website, they must choose a password. Users are responsible for maintaining the confidentiality of this password, as well as for all activities that occur in the session initiated with their name and password.
                        <br />
                        Users undertake to notify VINGLET as soon as possible of the unauthorized use of their username and/or password or any other security breach. VINGLET will not be responsible for any damages or losses that may arise due to non-compliance with this obligation by the User.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        8.- Changes
                        <br /><br />
                        VINGLET reserves the right to review its Privacy Policy at any time it deems appropriate. For this reason, we ask that you regularly check this Privacy Policy to read the most recent version of it.
                        <br />
                        However, any change that occurs in this Privacy Policy will be communicated to the User.
                    </p>


                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        9.- Publicity of your data
                        <br /><br />
                        The VINGLET website has a Site in the VINGLET, FACEBOOK, INSTAGRAM, LINKEDIN, YOUTUBE and/or RRSS applications.
                        <br />
                        In case you use these Sites, you must remember that the personal information you send will be public and will be available to Users who consult it, who may use your data in an unwanted way. VINGLET is not responsible for the personal information or the content that you decide to disclose in these spaces.
                        <br />
                        For VINGLET your privacy is very important and that you trust the way we treat your data. To ensure that your data is correct and that you can freely and comfortably exercise your rights to access and rectify your data, we provide you with access to your User account where you can modify what you deem appropriate there.
                        <br />
                        Users accept that the data entered as personal information be assigned and/or transferred to any controlling company, controlled or associated with VINGLET.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        10.- Links to web pages
                        <br /><br />
                        The VINGLET Website may contain links to web pages of third-party companies and entities. VINGLET cannot be held responsible for the way in which these companies treat the protection of privacy and personal data, so we advise you to carefully read the Privacy Policy statements of these web pages that are not owned by VINGLET with regarding the use, processing and protection of personal data.
                        <br />
                        The conditions offered by these web pages may not be the same as those offered by VINGLET.
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        11.- Questions
                        <br /><br />
                        If you have any questions about this Privacy Policy or the processing of your data, please contact VINGLET by email to the following email address: <MailToVinglet />
                    </p>

                    <p className="text-gray-500 sm:text-lg mb-6 md:mb-8">
                        12.- Acceptance and Consent.
                        <br /><br />
                        Users declare that they have been informed of the conditions on the protection of personal data, accepting and consenting to the treatment of these by VINGLET, in the manner and for the purposes indicated in this Privacy Policy.
                    </p>
                </div>
            </div>

            <Footer/>
        </>
    )
}

export default PrivacyPolicy;
