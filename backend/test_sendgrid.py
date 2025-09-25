# using SendGrid's Python Library
# https://github.com/sendgrid/sendgrid-python
import os
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

# Load environment variables
from dotenv import load_dotenv
load_dotenv()

message = Mail(
    from_email='no.reply@myhomebuddy.ca',
    to_emails='arnav@myhomebuddy.ca',
    subject='SendGrid Test - HomeBuddy Services',
    html_content='<strong>SendGrid integration test successful for HomeBuddy Services!</strong><br><br>This is a test email to verify the SendGrid API key is working correctly.')

try:
    sg = SendGridAPIClient(os.environ.get('SENDGRID_API_KEY'))
    # sg.set_sendgrid_data_residency("eu")
    # uncomment the above line if you are sending mail using a regional EU subuser
    response = sg.send(message)
    print(f"✅ Email sent successfully!")
    print(f"Status Code: {response.status_code}")
    print(f"Response Body: {response.body}")
    print(f"Response Headers: {response.headers}")
except Exception as e:
    print(f"❌ Error sending email: {str(e)}")
    if hasattr(e, 'message'):
        print(f"Error message: {e.message}")