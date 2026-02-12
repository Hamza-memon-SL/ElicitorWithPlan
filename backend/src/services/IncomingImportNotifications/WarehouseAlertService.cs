using System.Net.Mail;
using System.Threading.Tasks;

namespace LogisticsManagement.Services
{
    public class WarehouseAlertService
    {
        private readonly string _warehouseEmail;
        
        public WarehouseAlertService(string warehouseEmail)
        {
            _warehouseEmail = warehouseEmail;
        }

        public async Task SendAlertAsync(string importDetails)
        {
            var mailMessage = new MailMessage
            {
                From = new MailAddress("alerts@logisticsmanagement.com"),
                Subject = "Incoming Import Alert",
                Body = $"Warehouse Operator,

Please prepare for the incoming imports with the following details:

{importDetails}\n\nThank you,\nLogistics Management System",
                IsBodyHtml = false
            };
            mailMessage.To.Add(_warehouseEmail);

            using (var smtpClient = new SmtpClient("smtp.logisticsmanagement.com"))
            {
                smtpClient.Port = 587;
                smtpClient.Credentials = new System.Net.NetworkCredential("alerts", "securepassword");
                smtpClient.EnableSsl = true;

                await smtpClient.SendMailAsync(mailMessage);
            }
        }
    }
}