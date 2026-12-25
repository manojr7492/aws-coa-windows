# GovernedDocuments


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**governed_documents** | [**GovernedDocumentsImportReport**](GovernedDocumentsImportReport.md) |  | 

## Example

```python
from coa_control_plane_server.models.governed_documents import GovernedDocuments

# TODO update the JSON string below
json = "{}"
# create an instance of GovernedDocuments from a JSON string
governed_documents_instance = GovernedDocuments.from_json(json)
# print the JSON string representation of the object
print(GovernedDocuments.to_json())

# convert the object into a dict
governed_documents_dict = governed_documents_instance.to_dict()
# create an instance of GovernedDocuments from a dict
governed_documents_from_dict = GovernedDocuments.from_dict(governed_documents_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


