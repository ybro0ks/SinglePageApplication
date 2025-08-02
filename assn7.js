function showDiv(divId) {
    var divs = document.querySelectorAll('.content');
    divs.forEach(div => div.style.display = 'none'); 
    document.querySelector('.' + divId).style.display = 'block'; 
}

document.addEventListener('DOMContentLoaded', function() {

    var form = document.getElementById('userForm');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();  // Prevent default 

            var formData = {
                title : document.getElementById('title').value,
                _id : document.getElementById('idfirst').value,
                firstName: document.getElementById('name').value,
                lastName: document.getElementById('surname').value,
                email: document.getElementById('email1').value,
                premiumMember : document.getElementById('premium')
            };

          
            // Perform AJAX POST request if validations pass
            $.ajax({
                type: "POST",
                url: "http://localhost:3010/users", 
                contentType: "application/json",
                data: JSON.stringify(formData),
                success: function(data) {
                    alert('Data submitted successfully');
                },
                error: function(xhr, status, error) {
                    alert('An error has occurred: ' + error);
                }
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function() {

        var neweform = document.getElementById('classUserForm');
        if (neweform) {
            neweform.addEventListener('submit', function(event) {
                event.preventDefault();  // Prevent default 
    
                var formData = {
                    _id : document.getElementById('UserIDL').value,
                    classesJoined: document.getElementById('ccnamez').value,
                };
    
              
                // Perform AJAX POST request if validations pass
                $.ajax({
                    type: "POST",
                    url: "http://localhost:3010/userClasses", 
                    contentType: "application/json",
                    data: JSON.stringify(formData),
                    success: function(data) {
                        alert('Data submitted successfully');
                    },
                    error: function(xhr, status, error) {
                        alert('An error has occurred: ' + error);
                    }
                });
            });
        }
    });

    var createClassform = document.getElementById('classForm');
    if (createClassform) {
        createClassform.addEventListener('submit', function(event) {
            event.preventDefault();  // Prevent default 

            var formData = {
                className : document.getElementById('name').value,
                ID : document.getElementById('idfirst').value,
                classDay: document.getElementById('classDay').value,
                Length: document.getElementById('SessionLength').value,
                Price : document.getElementById('price').value,
                numOfMembers : document.getElementById('numOfMembers').value
            };

          
            // Perform AJAX POST request if validations pass
            $.ajax({
                type: "POST",
                url: "http://localhost:3010/classes", 
                contentType: "application/json",
                data: JSON.stringify(formData),
                success: function(data) {
                    alert('Data submitted successfully');
                },
                error: function(xhr, status, error) {
                    alert('An error has occurred: ' + error);
                }
            });
        });
    }
    var retrievenewcForm = document.getElementById('classRetrieveForm1');
    if (retrievenewcForm) {
        retrievenewcForm.addEventListener('submit', function(event) {
            event.preventDefault();
    
            var idValue = document.getElementById('uIDc').value;
    
            if (!idValue) {
                alert("ID Cannot be Empty");
                return;
            }
    
            // Perform AJAX GET request if validations pass
            $.ajax({
                type: "GET",
                url: `http://localhost:3010/classes?_id=${encodeURIComponent(idValue)}`,
                success: function(data) {
                    convertContractData(data);
                    alert("Success");
                },
                error: function(xhr, status, error) {
                    alert('An error has occurred: ' + error);
                }
            });
        });
    }

    var retrievenewcxForm = document.getElementById('classUserRetrieveForm1');
    if (retrievenewcxForm) {
        retrievenewcForm.addEventListener('submit', function(event) {
            event.preventDefault();
    
            var idValue = document.getElementById('uIEc').value;
    
            if (!idValue) {
                alert("ID Cannot be Empty");
                return;
            }
    
            // Perform AJAX GET request if validations pass
            $.ajax({
                type: "GET",
                url: `http://localhost:3010/userclasses?_id=${encodeURIComponent(idValue)}`,
                success: function(data) {
                    convertUserData(data);
                    alert("Success");
                },
                error: function(xhr, status, error) {
                    alert('An error has occurred: ' + error);
                }
            });
        });
    }


 var retrievecForm = document.getElementById('userRetrieveForm1');
 if (retrievecForm) {
    retrievecForm.addEventListener('submit', function(event) {
        event.preventDefault();

        var idValue = document.getElementById('uID').value;

        if (!idValue) {
            alert("ID Cannot be Empty");
            return;
        }

        // Perform AJAX GET request if validations pass
        $.ajax({
            type: "GET",
            url: `http://localhost:3010/users?_id=${encodeURIComponent(idValue)}`,
            success: function(data) {
                convertContractData(data);
                alert("Success");
            },
            error: function(xhr, status, error) {
                alert('An error has occurred: ' + error);
            }
        });
    });
    var updateForm = document.getElementById('userUpdateForm');
if (updateForm) {
    updateForm.addEventListener('submit', function(event){
        event.preventDefault();

        var formData = {
            tid : document.getElementById('ID3t').value,
            premiumMember : document.getElementById('premiuml').value
           
        }

        $.ajax({
            type: "PUT",
            url: "http://localhost:3010/users", 
           contentType: "application/json",
          data: JSON.stringify(formData),
            success: function(data) {
                alert('landlord has been Updated');
            },
            error: function(xhr, status, error) {
                alert('An error has occurred: ' + error);
            }
        })

        
    })
}
var updateUserClassesnForm = document.getElementById('userUpdateForm');
if (updateUserClassesnForm) {
    updateUserClassesnForm.addEventListener('submit', function(event){
        event.preventDefault();

        var formData = {
            tid : document.getElementById('ID7t').value,
            classesJoined : document.getElementById('newclassesjoined').value
           
        }

        $.ajax({
            type: "PUT",
            url: "http://localhost:3010/users", 
           contentType: "application/json",
          data: JSON.stringify(formData),
            success: function(data) {
                alert('data has been Updated');
            },
            error: function(xhr, status, error) {
                alert('An error has occurred: ' + error);
            }
        })

        
    })
}
var updateccForm = document.getElementById('classUpdateForm');
if (updateccForm) {
    updateccForm.addEventListener('submit', function(event){
        event.preventDefault();

        var formData = {
            tid : document.getElementById('ID4t').value,
            Session : document.getElementById('lengthNew').value
           
        }

        $.ajax({
            type: "PUT",
            url: "http://localhost:3010/classes", 
           contentType: "application/json",
          data: JSON.stringify(formData),
            success: function(data) {
                alert('landlord has been Updated');
            },
            error: function(xhr, status, error) {
                alert('An error has occurred: ' + error);
            }
        })

        
    })
}

var deletecForm = document.getElementById('classDeleteForm');
if (deletecForm) {
    deletecForm.addEventListener('submit', function(event) {
        event.preventDefault();

        var userId = document.getElementById('delIDc').value;
        if (!userId) {
            alert('Please enter a User ID.');
            return;
        }

        $.ajax({
            type: "DELETE",
            url: "http://localhost:3010/classes/" + encodeURIComponent(userId),
            success: function(data) {
                alert('class has been deleted');
            },
            error: function(xhr, status, error) {
                alert('An error has occurred: ' + error);
            }
        });
    });
}

var deleteclassUserForm = document.getElementById('UserclassDeleteForm');
if (deletecForm) {
    deletecForm.addEventListener('submit', function(event) {
        event.preventDefault();

        var userId = document.getElementById('delIFc').value;
        if (!userId) {
            alert('Please enter a User ID.');
            return;
        }

        $.ajax({
            type: "DELETE",
            url: "http://localhost:3010/userclasses/" + encodeURIComponent(userId),
            success: function(data) {
                alert('class has been deleted');
            },
            error: function(xhr, status, error) {
                alert('An error has occurred: ' + error);
            }
        });
    });
}

var deleteForm = document.getElementById('userDeleteForm');
if (deleteForm) {
    deleteForm.addEventListener('submit', function(event) {
        event.preventDefault();

        var userId = document.getElementById('delID').value;
        if (!userId) {
            alert('Please enter a User ID.');
            return;
        }

        $.ajax({
            type: "DELETE",
            url: "http://localhost:3010/user/" + encodeURIComponent(userId),
            success: function(data) {
                alert('User has been deleted');
            },
            error: function(xhr, status, error) {
                alert('An error has occurred: ' + error);
            }
        });
    });
}
 
}


});
