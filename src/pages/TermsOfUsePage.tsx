import { Link } from 'react-router-dom'
import LegalPageLayout from 'components/legal/LegalPageLayout'
import { APP_ROUTES } from 'routes/appRoutes'

// On any change, bump TERMS_VERSION in the Auth0 Action "Terms acceptance" — all users re-accept.
const TermsOfUsePage = () => (
  <LegalPageLayout title="Terms of Service" effectiveDate="June 2, 2023">
    <p>
      <strong>PLEASE READ THESE RULES CAREFULLY BEFORE USING WeFriiends</strong>
    </p>
    <p>
      These are the rules for using the WeFriiends App, our website
      https://wefriiends.com/ and all other web pages from our website and any
      other content, applications, features, products, and services offered by
      us that are referred to in these Terms and Conditions.
    </p>
    <p>
      To access the WeFriiends website and its services, you must first register
      for a WeFriiends account or utilize all WeFriiends services through a
      mobile device, mobile application, or computer (the “Service”). By
      registering on our Service, you agree to be bound by these Terms and
      Conditions:
    </p>
    <ul>
      <li>These Terms of Service.</li>
      <li>
        WeFriiends <Link to={APP_ROUTES.privacy}>Privacy Policy</Link>.
      </li>
    </ul>
    <p>
      If you do not acknowledge and consent to being bound by the terms
      mentioned in this Agreement, then you should not use the Service. We may
      sometimes update this Agreement and the Service. If you continue to use
      WeFriiends ’s Service after changes are implemented, then it means that
      you give your consent to the revised Agreement. This also expresses your
      approval that this Agreement shall supersede any prior agreements and
      shall govern your entire relationship with WeFriiends. So regularly review
      this Terms of Use page for the latest updates on our terms and conditions.
    </p>

    <h2>1. Who Can Use The WeFriiends App</h2>
    <p>
      You must be at least 18 years of old to be eligible to create an account
      on WeFriiends and use the Service. When you sign up to use WeFriiends,
      you’ll be asked to confirm your date of birth so that we can check that
      you are the above age or older. The App without the permission of your
      legal representative.
    </p>
    <h3>By using the WeFriiends App, you state that:</h3>
    <ul>
      <li>
        You are not a person who is barred from using the WeFriiends App under
        the laws of Brazil or any other applicable jurisdiction.
      </li>
      <li>
        You will provide us with correct information when creating your profile,
        and will not create an account using information from another person.
      </li>
      <li>
        You will comply with these Terms and all applicable local, state,
        national, and international laws, rules, and regulations.
      </li>
      <li>
        In the event that your access to the WeFriiends App has been suspended,
        interrupted or somehow blocked or removed by us, you will not attempt to
        create a new account.
      </li>
    </ul>

    <h2>2. Your Account.</h2>
    <p>
      To utilize WeFriiends, you should sign in to your WeFriiends account
      either through your Facebook, Google, or mail account. If you choose to
      log in through your Facebook account, you then allow us to access and use
      particular Facebook account information, including but not restricted to
      your public Facebook profile and data of the Facebook friends that you
      have in common with other WeFriiends users. If you’re looking into
      understanding more about the data that we may access, please see our{' '}
      <Link to={APP_ROUTES.privacy}>Privacy Policy</Link>.
    </p>
    <p>
      You are liable for keeping the confidentiality of your own login
      credentials that you use to sign up for WeFriiends, and you are
      exclusively accountable for all actions that transpire under those
      credentials. WeFriiends is not answerable for a lack of confidentiality on
      the user’s part. However, if you presume that somebody may have gained
      unauthorized access to your account, please directly contact us at{' '}
      <a href="mailto:info@wefriiends.com">info@wefriiends.com</a>
    </p>

    <h2>3. Your Rights to Use the WeFriiends App</h2>
    <p>
      Subject to your compliance with these Terms, WeFriiends grants you a
      personal, worldwide, royalty-free, non-transferable, non-exclusive,
      revocable, non-sublicensable license to: (a) access and use the Services
      for your non-commercial use (b) download, install and use the WeFriiends
      App on one or more mobile device(s).
    </p>
    <p>
      Any software that we provide you, including the WeFriiends App, may
      automatically download and install upgrades, updates, or other new
      features and regularly send log information to our servers. You may be
      able to adjust these automatic downloads through your mobile device
      settings.
    </p>

    <h2>4. Rights You Give Us</h2>
    <p>
      The WeFriiends App lets you create, upload, post, send, receive, and store
      images (such as your profile photo). When you do that, you retain whatever
      ownership rights in that content you had to begin with. But you grant us a
      license to use that content.
    </p>
    <p>
      For all content you submit to the Service other than Public Content, you
      grant WeFriiends and our affiliates a non-exclusive, worldwide,
      royalty-free, sublicensable, and transferable license to host, store, use,
      display, reproduce, modify, adapt, edit, publish, and distribute that
      content. This license is for the limited purpose of operating, developing,
      providing, promoting, and improving the Service and researching and
      developing new ones.
    </p>
    <p>
      You can end these licenses anytime by deleting your content or account.
      However, the content will continue to appear if you shared it with others
      and they have not deleted it.
    </p>
    <p>
      If you volunteer feedback or suggestions, we can use your ideas without
      compensating you.
    </p>

    <h2>5. Safety Provisions; Your Interactions with Others.</h2>
    <p>
      WeFriiends tries to foster a safe user experience through features like
      warnings, but it is not responsible for any user’s behavior on or off the
      Service. You, as the User, agree to exercise caution in all interactions
      with other users, particularly if you choose to communicate outside of the
      Service or meet in person. In addition, before using the Service, you
      agree to review and obey WeFriiends’ Safety Tips. You also comply that you
      will not share your financial information (such as credit card or bank
      account numbers) with other users, nor will you wire or otherwise pay
      money to them. WeFriiends DOES NOT PERFORM CRIMINAL BACKGROUND CHECKS ON
      ITS USERS OR OTHERWISE INQUIRE INTO THE BACKGROUND OF ITS USERS, AND
      WeFriiends MAKES NO REPRESENTATIONS OR WARRANTIES AS TO THE CONDUCT OF
      USERS. THUS, YOU ARE SOLELY RESPONSIBLE FOR YOUR DEALINGS AND LEVEL OF
      INTERACTIONS WITH OTHER USERS.
    </p>

    <h2>6. Modifying the Service and Termination.</h2>
    <p>
      We are constantly improving the WeFriiends App and creating new services.
      That means we may add or remove features, products or functionality, and
      we also may suspend or stop the WeFriiends App at any time without notice.
    </p>
    <p>
      You can terminate these Terms at any time by deleting your account. We can
      also terminate these Terms or deactivate your WeFriiends account at any
      time if we think you have violated these Terms or for any reason. We may
      deactivate your account due to prolonged inactivity, and we may reclaim
      your username at any time for any reason.
    </p>

    <h2>7. Community Rules.</h2>
    <p>You are agreeing that by using the Service, you will therefore not:</p>
    <ul>
      <li>
        use the Service for any illicit or illegal activity or activity
        expressly or tacitly forbidden by this Agreement.
      </li>
      <li>utilize the Service for any nefarious purposes.</li>
      <li>
        Other users should not be spammed, solicited for money, or defrauded.
      </li>
      <li>
        impersonate another person or entity, or post photographs of another
        person without their consent.
      </li>
      <li>
        post any Content that hampers or violates the rights of others,
        including rights of publicity, privacy, copyright, trademark, or any
        other intellectual property or contractual right.
      </li>
      <li>
        publish any Content that is hate speech, threatening, sexually explicit,
        or pornographic; incites violence, or contains nudity, graphic or
        gratuitous violence.
      </li>
      <li>
        publish any Content that encourages racism, bigotry, hatred, or physical
        damage to any group or individual.
      </li>
      <li>
        Solicit the passwords or other personal identifying information from
        other users for commercial or illicit purposes, or broadcast another
        person’s personal information without his or her permission.
      </li>
      <li>
        use another user’s account, share an account with another user, or have
        multiple accounts.
      </li>
      <li>
        If we have already terminated your account, you may not create a new
        account without our permission.
      </li>
    </ul>

    <h2>8. Other Users’ Content.</h2>
    <p>
      While WeFriiends maintains the right to review and remove Content that
      violates this Agreement, such Content is solely the responsibility of the
      user who uploads it, and WeFriiends cannot guarantee that all Content will
      comply with this Agreement. If you come across any Content on the Service
      that violates this Agreement, please report it through the Service and we
      will address it appropriately.
    </p>

    <h2>9. Purchases.</h2>
    <p>
      WeFriiends may, from time to time, make products and services available
      for purchase (“in-app purchases”) via iTunes, Google Play, mobile billing,
      WeFriiends direct billing, or other payment methods permitted by
      WeFriiends.
    </p>
    <p>
      If you choose to make an in-app purchase, you will be prompted to confirm
      your purchase with the applicable payment provider, and your method of
      payment (whether it is your card or a third-party account like Google Play
      or iTunes) (the user’s “Payment Method”) will be charged at the prices
      displayed to you for the Service (s) you’ve chosen, plus any sales or
      similar taxes that may be imposed on your payments, and you authorize
      WeFriiends or the third-party account, as applicable, to charge you.
    </p>
    <p>
      <strong>Auto-Renewal.</strong> If you purchase an automatic recurring
      periodic membership, your Payment Method will be charged until you cancel
      the subscription.
    </p>

    <h2>10. Disclaimers.</h2>
    <p>
      WeFriiends PROVIDES THE SERVICE ON AN “AS IS” AND “AS AVAILABLE” BASIS AND
      TO THE EXTENT PERMITTED BY APPLICABLE LAW, GRANTS WITH NO WARRANTIES OF
      ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE CONCERNING THE
      SERVICE (INCLUDING ALL THE CONTENT CONTAINED THEREIN), INCLUDING, WITHOUT
      LIMITATION, ANY IMPLIED WARRANTIES OF SATISFACTORY QUALITY,
      MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE OR NON-INFRINGEMENT.
      WeFriiends DOES NOT REPRESENT OR WARRANT THAT (A) THE SERVICE WILL BE
      UNINTERRUPTED, SECURE, OR ERROR-FREE, (B) ANY DEFECTS OR ERRORS IN THE
      SERVICE WILL BE CORRECTED, OR (C) THAT ANY CONTENT OR INFORMATION YOU
      OBTAIN ON OR THROUGH THE SERVICE WILL BE ACCURATE.
    </p>
    <p>
      WeFriiends ASSUMES NO LIABILITY FOR ANY CONTENT POSTED, SENT, OR RECEIVED
      THROUGH THE SERVICE BY YOU OR ANY OTHER USER OR THIRD PARTY. ANY MATERIAL
      DOWNLOADED OR OTHERWISE OBTAINED THROUGH THE USE OF THE SERVICE IS
      ACCESSED AT YOUR OWN DISCRETION AND RISK.
    </p>
  </LegalPageLayout>
)

export default TermsOfUsePage
